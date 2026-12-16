import { test } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { StandardWebhookVerifier } from "../../src/modules/payment/infrastructure/webhooks/standard-webhook.verifier.js";
import { WebhookVerificationError } from "../../src/modules/payment/domain/exceptions/payment.errors.js";

const secretBytes = Buffer.from("super-secret-webhook-key");
const secret = `whsec_${secretBytes.toString("base64")}`;
const rawBody = JSON.stringify({ type: "codi.qr.payment_received", amount: 0.01 });

function sign(id: string, timestamp: string, body: string): string {
  return createHmac("sha256", secretBytes).update(`${id}.${timestamp}.${body}`).digest("base64");
}

test("webhook con firma válida pasa la verificación", () => {
  const verifier = new StandardWebhookVerifier(secret);
  const id = "msg_123";
  const timestamp = String(Math.floor(Date.now() / 1000));
  const signature = `v1,${sign(id, timestamp, rawBody)}`;

  assert.doesNotThrow(() =>
    verifier.verify(rawBody, { id, timestamp, signature })
  );
});

test("webhook con firma alterada o body alterado falla", () => {
  const verifier = new StandardWebhookVerifier(secret);
  const id = "msg_123";
  const timestamp = String(Math.floor(Date.now() / 1000));
  const signature = `v1,${sign(id, timestamp, rawBody)}`;

  assert.throws(
    () => verifier.verify(`${rawBody} `, { id, timestamp, signature }),
    WebhookVerificationError
  );
  assert.throws(
    () => verifier.verify(rawBody, { id, timestamp, signature: "v1,AAAA" }),
    WebhookVerificationError
  );
});

test("webhook con timestamp expirado falla", () => {
  const verifier = new StandardWebhookVerifier(secret);
  const id = "msg_123";
  const timestamp = String(Math.floor(Date.now() / 1000) - 1000);
  const signature = `v1,${sign(id, timestamp, rawBody)}`;

  assert.throws(
    () => verifier.verify(rawBody, { id, timestamp, signature }),
    WebhookVerificationError
  );
});

test("webhook sin secreto configurado falla con reason not_configured", () => {
  const verifier = new StandardWebhookVerifier("");
  const now = String(Math.floor(Date.now() / 1000));

  assert.throws(
    () => verifier.verify(rawBody, { id: "x", timestamp: now, signature: "v1,AAAA" }),
    (error: unknown) =>
      error instanceof WebhookVerificationError && error.reason === "not_configured"
  );
});

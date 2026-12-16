import { test } from "node:test";
import assert from "node:assert/strict";
import {
  assertValidAmount,
  assertValidConcept,
} from "../../src/modules/transaction/domain/services/transaction.policy.js";
import {
  DEFAULT_EXPIRATION_SECONDS,
  generateNumRef,
  normalizeExpiration,
} from "../../src/modules/payment/domain/services/charge.policy.js";
import { ValidationError } from "../../src/shared/domain/validation-error.js";

test("monto válido con máximo 2 decimales", () => {
  assert.equal(assertValidAmount(0.01), 0.01);
  assert.equal(assertValidAmount(150), 150);
  assert.equal(assertValidAmount(10.5), 10.5);
});

test("monto inválido: cero, negativo, NaN o más de 2 decimales", () => {
  assert.throws(() => assertValidAmount(0), ValidationError);
  assert.throws(() => assertValidAmount(-5), ValidationError);
  assert.throws(() => assertValidAmount(Number.NaN), ValidationError);
  assert.throws(() => assertValidAmount(1.234), ValidationError);
});

test("concepto obligatorio y máximo 40 caracteres", () => {
  assert.equal(assertValidConcept("  Pedido #1  "), "Pedido #1");
  assert.throws(() => assertValidConcept("   "), ValidationError);
  assert.throws(() => assertValidConcept("a".repeat(41)), ValidationError);
  assert.equal(assertValidConcept("a".repeat(40)).length, 40);
});

test("expiración: default 600, 0 sin expiración, mínimo 360", () => {
  assert.equal(normalizeExpiration(undefined), DEFAULT_EXPIRATION_SECONDS);
  assert.equal(normalizeExpiration(null), DEFAULT_EXPIRATION_SECONDS);
  assert.equal(normalizeExpiration(0), 0);
  assert.equal(normalizeExpiration(360), 360);
  assert.throws(() => normalizeExpiration(359), ValidationError);
  assert.throws(() => normalizeExpiration(360.5), ValidationError);
  assert.throws(() => normalizeExpiration("600"), ValidationError);
});

test("numRef es numérico de 1 a 7 dígitos", () => {
  for (let i = 0; i < 20; i += 1) {
    assert.match(generateNumRef(), /^[1-9][0-9]{0,6}$/);
  }
});

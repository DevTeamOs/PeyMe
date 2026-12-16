import { test } from "node:test";
import assert from "node:assert/strict";
import { decodePathSegment } from "../../src/shared/presentation/http/decode-path-segment.js";
import { ValidationError } from "../../src/shared/domain/validation-error.js";

test("decodePathSegment decodifica un segmento válido", () => {
  assert.equal(decodePathSegment("negocio-123"), "negocio-123");
  assert.equal(decodePathSegment("a%20b"), "a b");
});

test("decodePathSegment traduce un porcentaje inválido a ValidationError", () => {
  assert.throws(() => decodePathSegment("%E0%A4%A"), ValidationError);
});

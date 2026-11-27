import { test } from "node:test";
import assert from "node:assert/strict";
import {
  MIN_FILL_MS,
  errorMessageFor,
  isLikelyBot,
  validateContact,
} from "./contact.ts";

const good = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  message: "Hello there, I would like to chat about a role.",
};

test("valid input is trimmed and accepted", () => {
  const result = validateContact({
    name: "  Ada  ",
    email: " ada@example.com ",
    message: "  ten chars!  ",
  });
  assert.deepEqual(result, {
    ok: true,
    value: { name: "Ada", email: "ada@example.com", message: "ten chars!" },
  });
});

test("name must be 2-100 characters", () => {
  assert.equal(validateContact({ ...good, name: "A" }).ok, false);
  assert.equal(validateContact({ ...good, name: "x".repeat(101) }).ok, false);
});

test("email must look like an address and fit 254 characters", () => {
  assert.equal(validateContact({ ...good, email: "not-an-email" }).ok, false);
  assert.equal(validateContact({ ...good, email: "a@b" }).ok, false);
  const long = `${"x".repeat(250)}@ex.com`;
  assert.equal(validateContact({ ...good, email: long }).ok, false);
});

test("message must be 10-5000 characters", () => {
  assert.equal(validateContact({ ...good, message: "short" }).ok, false);
  assert.equal(
    validateContact({ ...good, message: "x".repeat(5001) }).ok,
    false,
  );
});

test("a filled honeypot is a bot", () => {
  assert.equal(isLikelyBot({ honeypot: "http://spam", elapsedMs: 60_000 }), true);
});

test("submitting faster than the time trap is a bot", () => {
  assert.equal(isLikelyBot({ honeypot: "", elapsedMs: MIN_FILL_MS - 1 }), true);
});

test("a person who took their time is not a bot", () => {
  assert.equal(isLikelyBot({ honeypot: "", elapsedMs: MIN_FILL_MS }), false);
});

test("the database rate limit gets its own friendly message", () => {
  assert.match(errorMessageFor({ message: "rate_limited" }), /too many/i);
  assert.match(errorMessageFor({ message: "anything else" }), /try again/i);
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { progressPercent } from "./progress.ts";

test("tanpa task = 0", () => assert.equal(progressPercent([]), 0));
test("bobot 10/5/5, selesai 10 dan 5 = 75", () =>
  assert.equal(progressPercent([{ weight: 10, done: true }, { weight: 5, done: true }, { weight: 5, done: false }]), 75));
test("semua selesai = 100", () => assert.equal(progressPercent([{ weight: 3, done: true }]), 100));
test("bobot 11 ditolak", () => assert.throws(() => progressPercent([{ weight: 11, done: false }]), RangeError));
test("bobot 0 ditolak", () => assert.throws(() => progressPercent([{ weight: 0, done: false }]), RangeError));

import { test } from "node:test";
import assert from "node:assert/strict";
import { approvalChain } from "./approval.ts";

test("pas batas Kacab: hanya Kacab", () => assert.deepEqual(approvalChain(500_000_000), ["kacab"]));
test("di atas batas Kacab: Kacab lalu madya", () => assert.deepEqual(approvalChain(500_000_001), ["kacab", "madya"]));
test("batas pratama: Kacab lalu pratama", () => assert.deepEqual(approvalChain(10_000_000_000), ["kacab", "pratama"]));
test("di atas pratama: Kacab lalu utama", () => assert.deepEqual(approvalChain(10_000_000_001), ["kacab", "utama"]));
test("nilai negatif ditolak", () => assert.throws(() => approvalChain(-1), RangeError));
test("tanpa jenjang yang mencakup nilai: error, bukan crash", () =>
  assert.throws(() => approvalChain(999, [{ tier: "kacab", max: 100 }]), RangeError));
test("batas bisa diganti lewat parameter", () =>
  assert.deepEqual(approvalChain(150, [{ tier: "kacab", max: 100 }, { tier: "utama", max: Infinity }]), ["kacab", "utama"]));

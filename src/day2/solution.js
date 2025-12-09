import { ranges } from "./data.js";

const testIds = `11-22,95-115,998-1012,1188511880-1188511890,222220-222224,
1698522-1698528,446443-446449,38593856-38593862,565653-565659,
824824821-824824827,2121212118-2121212124`
  .split(",")
  .map((r) => r.split("-").map((n) => Number.parseInt(n)));

let allInvalidIds = new Set();

const checkForDupes = (num) => {
  const digits = String(num);
  if (digits.length <= 1) return false;

  for (let i = 0; i < digits.length / 2; i++) {
    const match = digits.slice(0, i + 1);
    // if (digits === `${match}${match}`) return true;
    const invalid = digits.split(match).every((c) => c === "");
    if (invalid) {
      return true;
    }
  }

  return false;
};

const runRange = (start, end) => {
  for (let i = start; i <= end; i++) {
    if (checkForDupes(i)) allInvalidIds.add(i);
  }
};

ranges.forEach(([start, end]) => runRange(start, end));

let total = 0;

for (const id of allInvalidIds) {
  total += id;
  console.log(id);
}

console.log(total);

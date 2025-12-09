import { DB } from "./data.js";

const [freshRangesRaw, idsRaw] = DB;

// const [freshRangesRaw, idsRaw] = `3-5
// 10-14
// 16-20
// 12-18

// 1
// 5
// 8
// 11
// 17
// 32`.split("\n\n");

// const [freshRangesRaw, idsRaw] = `3-10
// 8-15
// 30-50
// 45-60
// 120-150
// 140-180
// 300-320
// 310-400
// 800-850
// 830-900
// 1000-1100
// 1050-1150
// 2000-2100
// 2050-2075
// 3000-3200
// 3100-3300
// 5000-5050
// 6000-6100
// 7000-7500
// 9000-9500

// 12`.split("\n\n");

const freshRanges = freshRangesRaw
  .split("\n")
  .map((r) => r.split("-").map((num) => Number.parseInt(num)));

const ids = idsRaw.split("\n").map((id) => Number.parseInt(id));

// let totalFresh = 0;
// ids.forEach((id) => {
//   for (let i = 0; i < freshRanges.length; i++) {
//     const [start, end] = freshRanges[i];
//     if (id < start || id > end) continue;
//     if (id >= start && id <= end) {
//       totalFresh++;
//       return;
//     }
//   }
// });

const sortedRanges = freshRanges.sort((a, b) => a[0] - b[0]);

const mergeRanges = (ranges) => {
  const merged = [];

  for (let i = 0; i < ranges.length; i++) {
    const last = ranges?.[i - 1];
    const [curStart, curEnd] = ranges[i];
    const next = ranges?.[i + 1];
    if (last) {
      const [lastStart, lastEnd] = last;
      if (curStart >= lastStart && curEnd <= lastEnd) continue;
    }
    if (next) {
      const [nextStart, nextEnd] = next;
      if (curEnd >= nextStart && curEnd <= nextEnd) {
        merged.push([curStart, nextEnd]);
        continue;
      }
      if (curEnd < nextStart) {
        merged.push([curStart, curEnd]);
        continue;
      }
    }
    merged.push([curStart, curEnd]);
  }
  return merged;
};

let final = mergeRanges(sortedRanges);
let length = final.length + 1;

while (length > final.length) {
  length = final.length;
  final = [...mergeRanges(final)];
  final = [...mergeRanges(final)];
}

const result = final.reduce((acc, [start, end]) => {
  //   console.log(start, end, end - start);
  return acc + (end - start + 1);
}, 0);

console.log(result);

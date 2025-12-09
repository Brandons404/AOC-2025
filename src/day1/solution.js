import { rotations } from "./data.js";

// const test = `L68
// L30
// R48
// L5
// R60
// L55
// L1
// L99
// R14
// L82`.split("\n");

let pointer = 50;
let totalPasses = 0;

const size = 100;

const rotate = (dir, num) => {
  const newNum = Number.parseInt(num, 10);
  const dif = dir === "R" ? newNum : -newNum;

  let zeroCrosses = 0;

  if (dif > 0) {
    zeroCrosses = Math.floor((pointer + dif) / size);
  } else if (dif < 0) {
    const steps = -dif;
    const posFromTop = (size - pointer) % size;
    zeroCrosses = Math.floor((posFromTop + steps) / size);
  }

  const newPointer = (pointer + (dif % size) + size) % size;

  return { newPointer, zeroCrosses };
};

rotations.forEach((r) => {
  const [_, dir, num] = r.split(/([LR])/);
  const { newPointer, zeroCrosses } = rotate(dir, num);
  totalPasses += zeroCrosses;
  pointer = newPointer;
});

console.log(totalPasses);

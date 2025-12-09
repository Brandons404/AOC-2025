import { rolls as realRolls } from "./data.js";

const testRolls = `..@@.@@@@.
@@@.@.@.@@
@@@@@.@.@@
@.@@@@..@.
@@.@@@@.@@
.@@@@@@@.@
.@.@.@.@@@
@.@@@.@@@@
.@@@@@@@@.
@.@.@@@.@.`.split("\n");

const rolls = realRolls;

const getNeighbors = (stack, x, y) => {
  // x == nested index, y == element
  const deltas = [
    // y, x
    [-1, -1],
    [-1, 0],
    [-1, 1],
    [0, -1],
    [0, 1],
    [1, -1],
    [1, 0],
    [1, 1],
  ];

  let totalNeighbors = 0;

  deltas.forEach(([dy, dx]) => {
    const spot = stack?.[dy + y]?.[dx + x];
    if (spot === "@") totalNeighbors++;
  });

  return totalNeighbors;
};

const countAvailableRolls = (stack) => {
  let totalAvailable = 0;
  stack.forEach((row, y) => {
    row.split("").forEach((col, x) => {
      if (col === ".") return;
      const neighbors = getNeighbors(x, y);
      if (neighbors < 4) totalAvailable++;
    });
  });
  return totalAvailable;
};

const format = (stack) => {
  return stack.map((row) => row.join("")).join("\n");
};

const removeRolls = (stack) => {
  let newStack = [...stack].map((row) => row.split(""));
  let totalAvailable = 0;

  newStack.forEach((row, y) => {
    row.forEach((col, x) => {
      if (col !== "@") return;
      const neighbors = getNeighbors(stack, x, y);
      if (neighbors < 4) {
        newStack[y][x] = ".";
        totalAvailable++;
      }
    });
  });
  return { stack: newStack.map((row) => row.join("")), total: totalAvailable };
};

let totalRemoved = 0;
const cleanStack = (stack = rolls, total) => {
  if (total) totalRemoved += total;
  let { stack: currentStack, total: totalAvailable } = removeRolls(stack);
  if (total === 0) return currentStack;
  return cleanStack(currentStack, totalAvailable);
};

// console.log(countAvailableRolls());

console.log(cleanStack().join("\n"), totalRemoved);

type stack = string[][];

const getNeighbors = (stack: stack, x: number, y: number) => {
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

const countAvailableRolls = (stack: stack) => {
  let totalAvailable = 0;
  stack.forEach((row, y) => {
    row.forEach((col, x) => {
      if (col === ".") return;
      const neighbors = getNeighbors(stack, x, y);
      if (neighbors < 4) totalAvailable++;
    });
  });
  return totalAvailable;
};

export const removeRolls = (stack: stack) => {
  const newStack = [...stack];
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
  return { stack: newStack, total: totalAvailable };
};

// let totalRemoved = 0;
// const cleanStack = (stack: stack, total: number) => {
//   if (total) totalRemoved += total;
//   const { stack: currentStack, total: totalAvailable } = removeRolls(stack);
//   if (total === 0) return currentStack;
//   return cleanStack(currentStack, totalAvailable);
// };

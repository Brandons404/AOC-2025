import { problems } from "./data.js";
// const problems = `123 328  51 64
//  45 64  387 234
//   6 98  215 31
// *   +   *   +   `;

const part1 = () => {
  const mapped = problems.split("\n").map((i) => i.trim().split(/ +/));

  const solutions = [];

  for (let i = 0; i < mapped[mapped.length - 1].length; i++) {
    const nums = [];
    for (let k = 0; k < mapped.length - 1; k++) {
      nums.push(Number.parseFloat(mapped[k][i]));
    }
    const opperand = mapped[mapped.length - 1][i];
    const result = nums.reduce((acc, cur, ind) => {
      if (ind === 0) return cur;
      if (opperand === "+") return acc + cur;
      return acc * cur;
    }, null);
    solutions.push(result);
  }
  const final = solutions.reduce((acc, cur) => acc + cur, 0);
  console.log(final);
};

const part2 = () => {
  const problemRows = problems.split("\n");
  const solvedValues = [];
  let currentProblem = [];
  let opperand = "";

  for (let i = 0; i < problemRows[0].length; i++) {
    const currentNumber = [];
    let columnValues = "";
    problemRows.forEach((row, ind) => {
      columnValues += row[i];
      if (ind === problemRows.length - 1 && row[i] !== " ") {
        opperand = row[i];
        return;
      }
      if (![" ", ""].includes(row[i])) {
        currentNumber.push(row[i]);
        return;
      }
    });
    if (columnValues.trim() === "" || i === problemRows[0].length - 1) {
      if (currentNumber.length) currentProblem.push(currentNumber.join(""));
      const solution = currentProblem.map(Number).reduce((acc, cur, ind) => {
        if (ind === 0) return cur;
        if (opperand === "+") return acc + cur;
        return acc * cur;
      }, null);
      solvedValues.push(solution);
      currentProblem = [];
      continue;
    }
    if (!currentNumber.length) continue;
    currentProblem.push(currentNumber.join(""));
  }
  console.log(solvedValues.reduce((acc, cur) => acc + cur, 0));
};

part2();

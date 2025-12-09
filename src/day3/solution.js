import { banks } from "./data.js";

const testBanks = `987654321111111
811111111111119
234234234234278
818181911112111`.split("\n");

const getMaxJoltage2Batteries = (bank) => {
  let currentMax = 0;
  let nextMax = 0;

  for (let i = 0; i < bank.length; i++) {
    const currentBattVal = Number(bank[i]);
    if (currentBattVal > currentMax) {
      if (i < bank.length - 1) {
        currentMax = currentBattVal;
        nextMax = Number(bank[i + 1]);
        continue;
      }
    }
    if (currentBattVal > nextMax) {
      nextMax = currentBattVal;
    }
  }
  return `${currentMax}${nextMax}`;
};

const getMaxJoltage12Batteries = (bank) => {
  let maxJolts = "";
  let startPos = 0;

  for (let offset = 11; offset >= 0; offset--) {
    const end = bank.length - offset;
    const window = bank.split("").slice(startPos, end);
    let max = 0;
    let maxInd = 0;
    window.forEach((n, index) => {
      const num = Number.parseInt(n);
      if (num > max) {
        max = num;
        maxInd = index;
      }
    });
    maxJolts += max.toString();
    startPos += maxInd + 1;
  }
  return maxJolts;
};

const maxJolts = banks.reduce((acc, cur) => {
  return acc + Number(getMaxJoltage12Batteries(cur));
}, 0);

console.log(maxJolts);

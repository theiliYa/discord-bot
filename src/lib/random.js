export function rollDice(sides, random = Math.random) {
  if (!Number.isInteger(sides) || sides < 2) {
    throw new RangeError("sides must be an integer of at least 2");
  }
  return Math.floor(random() * sides) + 1;
}

export function flipCoin(random = Math.random) {
  return random() < 0.5 ? "Heads" : "Tails";
}

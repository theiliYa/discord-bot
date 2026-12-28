/**
 * Returns a random integer between 1 and `sides` (inclusive).
 * `random` can be replaced in tests with a predictable function.
 */
export function rollDice(sides, random = Math.random) {
  if (!Number.isInteger(sides) || sides < 2) {
    throw new RangeError("sides must be an integer of at least 2");
  }
  return Math.floor(random() * sides) + 1;
}

/**
 * Returns "Heads" or "Tails".
 */
export function flipCoin(random = Math.random) {
  return random() < 0.5 ? "Heads" : "Tails";
}

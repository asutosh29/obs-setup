const MIN_DELAY_MS = 250;
const MAX_DELAY_MS = 2500;
const ERROR_PROBABILITY = 0.35;

const sleep = (ms: number) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

const randomBetween = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

export const simulateUnreliableWork = async () => {
  const delayMs = randomBetween(MIN_DELAY_MS, MAX_DELAY_MS);

  await sleep(delayMs);

  if (Math.random() < ERROR_PROBABILITY) {
    throw new Error("Randomized slow-path failure");
  }

  return { delayMs };
};

const MIN_DELAY_MS = 250;
const MAX_DELAY_MS = 2500;
const ERROR_PROBABILITY = 0.35;
const ERROR_MESSAGES = [
  "Database connection timeout while querying movies table",
  "Primary database replica is unavailable",
  "Query execution exceeded service timeout budget",
  "Upstream recommendation service returned 503",
  "Cache warmup service failed to refresh Marvel keywords",
  "Rate limiter service rejected the request burst",
  "Message broker publish failed for slow-route event",
  "Authentication service latency breached service level objective",
];

const sleep = (ms: number) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

const randomBetween = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const pickRandom = <T>(items: T[]) => items[randomBetween(0, items.length - 1)];

export const simulateUnreliableWork = async () => {
  const delayMs = randomBetween(MIN_DELAY_MS, MAX_DELAY_MS);

  await sleep(delayMs);

  if (Math.random() < ERROR_PROBABILITY) {
    throw new Error(pickRandom(ERROR_MESSAGES));
  }

  return { delayMs };
};

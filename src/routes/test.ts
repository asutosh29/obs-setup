import { Router } from "express";

import { simulateUnreliableWork } from "../lib/utils";

const router = Router();

const marvelMovieKeywords = [
  "iron-man",
  "captain-america",
  "thor",
  "hulk",
  "black-widow",
  "hawkeye",
  "doctor-strange",
  "spider-man",
  "black-panther",
  "guardians",
];

router.get("/fast", (_req, res) => {
  res.status(200).json({
    source: "fast",
    keywords: marvelMovieKeywords,
  });
});

router.get("/slow", async (_req, res) => {
  try {
    const { delayMs } = await simulateUnreliableWork();

    res.status(200).json({
      source: "slow",
      keywords: marvelMovieKeywords,
      delayMs,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown slow route error";

    res.status(500).json({
      source: "slow",
      error: message,
    });
  }
});

export default router;

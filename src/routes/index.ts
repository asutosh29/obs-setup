import { Router } from "express";

import healthRouter from "./health";
import testRouter from "./test";

const router = Router();

router.use("/health", healthRouter);
router.use("/test", testRouter);

export default router;

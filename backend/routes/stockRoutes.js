import express from "express";
import { getQuote, getHistory } from "../controllers/stockController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/quote/:symbol", authMiddleware, getQuote);
router.get("/history/:symbol", authMiddleware, getHistory);

export default router;

import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";
import {
  createTransaction,
  listMyTransactions,
  listAllTransactions,
  approveTransaction,
  rejectTransaction
} from "../controllers/transactionController.js";

const router = express.Router();

router.post("/", authMiddleware, createTransaction);
router.get("/mine", authMiddleware, listMyTransactions);
router.get("/all", authMiddleware, adminMiddleware, listAllTransactions);
router.put("/:id/approve", authMiddleware, adminMiddleware, approveTransaction);
router.put("/:id/reject", authMiddleware, adminMiddleware, rejectTransaction);

export default router;

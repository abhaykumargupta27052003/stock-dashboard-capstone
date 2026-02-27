import express from "express";
import { register, login, me, listUsers, makeAdmin } from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", authMiddleware, me);
router.get("/users", authMiddleware, adminMiddleware, listUsers);
router.post("/make-admin", makeAdmin);

export default router;

import express from "express";
import { clerkWebhook } from "../controllers/webhook.controller.js";

const router = express.Router();

// Route must use raw body parsing to work with svix
router.post("/clerk", express.raw({ type: "application/json" }), clerkWebhook);

export default router;

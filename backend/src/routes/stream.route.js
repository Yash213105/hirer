import express from "express";
import { streamWebhook } from "../controllers/stream.controller.js";

const router = express.Router();

router.post("/", streamWebhook);

export default router;

import express from "express";
import { getStreamToken } from "../controllers/interview.controller.js";

const router = express.Router();

// GET a secure video token for the current user
router.get("/stream-token", getStreamToken);

export default router;

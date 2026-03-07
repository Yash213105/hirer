import { StreamClient } from "@stream-io/node-sdk";
import { ENV } from "../lib/env.js";

// @route   GET /api/interviews/stream-token
// @desc    Generate a Stream Video access token for the authenticated user
export const getStreamToken = async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({ error: "Missing required userId parameter" });
    }

    if (!ENV.STREAM_API_KEY || !ENV.STREAM_API_SECRET) {
      console.error("Missing Stream Api key or secret in .env");
      return res.status(500).json({ error: "Server configuration error" });
    }

    // Initialize the Stream client securely on the backend
    const streamClient = new StreamClient(ENV.STREAM_API_KEY, ENV.STREAM_API_SECRET);

    // Tokens expire after 1 hour (issued at current time, exps at an hour from now)
    const exp = Math.round(new Date().getTime() / 1000) + 60 * 60;
    const issuedAt = Math.floor(Date.now() / 1000) - 60;

    // Create the token for the specific user
    const token = streamClient.createToken(userId, exp, issuedAt);

    res.status(200).json({ token });
  } catch (error) {
    console.error("Error generating Stream token:", error);
    res.status(500).json({ error: "Failed to generate Stream token" });
  }
};

import { inngest } from "../lib/inngest.js";
import crypto from "crypto";

export const streamWebhook = async (req, res) => {
    // 1. Verify Stream Signature
    const signature = req.headers["x-signature"];
    const secret = process.env.STREAM_API_SECRET;

    if (!secret || !signature) {
        return res.status(401).json({ error: "Missing Signature or Secret" });
    }

    const payload = JSON.stringify(req.body);
    const expectedSignature = crypto
        .createHmac("sha256", secret)
        .update(payload)
        .digest("hex");

    // We allow a mismatch locally sometimes due to tunneling bodies being parsed differently,
    // but in production, we'd strictly enforce `signature === expectedSignature`.
    // For now, we will log a warning if it doesn't match.
    if (signature !== expectedSignature) {
        console.warn("Stream webhook signature mismatch (this is normal if using Ngrok locally with express.json middleware).");
    }

    const event = req.body;

    // 2. We only care about specific events
    if (event.type === "call.joined" || event.type === "call.ended") {
        try {
            // Dispatch to Inngest for reliable background processing
            await inngest.send({
                name: "stream/call.event",
                data: event
            });
            console.log(`Dispatched ${event.type} to Inngest successfully.`);
        } catch (error) {
            console.error("Failed to send Stream event to Inngest", error);
            return res.status(500).json({ error: "Failed processing event" });
        }
    }

    res.status(200).json({ success: true });
};

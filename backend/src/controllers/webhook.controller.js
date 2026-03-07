import { Webhook } from "svix";
import { inngest } from "../lib/inngest.js";

export const clerkWebhook = async (req, res) => {
    const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;

    if (!WEBHOOK_SECRET) {
        console.error("Missing Webhook Secret. Please add CLERK_WEBHOOK_SECRET from Clerk Dashboard to .env");
        return res.status(500).json({ error: "Server Configuration Error: Missing Secret" });
    }

    // Get the headers and body
    const svix_id = req.headers["svix-id"];
    const svix_timestamp = req.headers["svix-timestamp"];
    const svix_signature = req.headers["svix-signature"];

    // If there are no headers, error out
    if (!svix_id || !svix_timestamp || !svix_signature) {
        return res.status(400).json({ error: "Error occured -- no svix headers" });
    }

    // Get the body
    const payload = req.body.toString();
    const headers = {
        "svix-id": svix_id,
        "svix-timestamp": svix_timestamp,
        "svix-signature": svix_signature,
    };

    // Create a new Svix instance with your secret
    const wh = new Webhook(WEBHOOK_SECRET);

    let evt;

    // Verify the payload with the headers
    try {
        evt = wh.verify(payload, headers);
    } catch (err) {
        console.error("Error verifying webhook:", err);
        return res.status(400).json({ error: "Error occurred verifying webhook signature" });
    }

    // Handle the specific event
    const eventType = evt.type;

    if (eventType === "user.created") {
        try {
            // Dispatch the event to Inngest for reliable background processing
            await inngest.send({
                name: "clerk/user.created",
                data: evt.data
            });
            console.log("Successfully dispatched user.created event to Inngest.");
        } catch (error) {
            console.error("Error sending event to Inngest:", error);
        }
    }

    res.status(200).json({ success: true, message: "Webhook processed via Inngest" });
};

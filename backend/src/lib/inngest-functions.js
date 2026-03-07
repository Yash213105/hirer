import { inngest } from "./inngest.js";
import User from "../models/User.js";
import Session from "../models/Session.js";

export const syncUserCreation = inngest.createFunction(
  { id: "sync-user-creation" },
  { event: "clerk/user.created" },
  async ({ event, step }) => {
    const { id, email_addresses, first_name, last_name, image_url } = event.data;
    
    // Step 1: Extract and format user data
    const userData = await step.run("format-user-data", async () => {
      return {
        clerkId: id,
        name: `${first_name || ""} ${last_name || ""}`.trim() || "New User",
        email: email_addresses && email_addresses[0] ? email_addresses[0].email_address : "",
        profileImage: image_url,
      };
    });

    // Step 2: Save to MongoDB Database
    await step.run("save-user-to-mongodb", async () => {
      // Use upsert to prevent unique constraint errors if the event is retried or sent twice
      await User.findOneAndUpdate(
        { clerkId: userData.clerkId },
        { $set: userData },
        { new: true, upsert: true }
      );
      
      return { success: true, message: `User ${userData.clerkId} saved to database.` };
    });
  }
);

export const syncStreamEvents = inngest.createFunction(
    { id: "sync-stream-events" },
    { event: "stream/call.event" },
    async ({ event, step }) => {
        const streamEvent = event.data;
        const callType = streamEvent.type; // "call.joined" or "call.ended"
        const callId = streamEvent.call?.id;
        const userId = streamEvent.user?.id;
        
        if (!callId) return { message: "No call ID provided in event" };

        if (callType === "call.joined") {
            await step.run("record-user-join", async () => {
                // If the user isn't provided (e.g. anonymous), we can skip pushing them or just log the start
                const participantUpdate = userId ? {
                    $addToSet: { // Prevents duplicate joins of the same user
                        participants: { clerkId: userId, joinedAt: new Date() }
                    }
                } : {};

                await Session.findOneAndUpdate(
                    { interviewId: callId },
                    { 
                        $setOnInsert: { startTime: new Date(), status: "active" },
                        ...participantUpdate
                    },
                    { new: true, upsert: true }
                );
            });
            return { message: `Recorded user ${userId} joining call ${callId}` };
        }

        if (callType === "call.ended") {
            await step.run("end-call-session", async () => {
                await Session.findOneAndUpdate(
                    { interviewId: callId },
                    { $set: { endTime: new Date(), status: "completed" } }
                );
            });
            return { message: `Ended call ${callId}` };
        }
        
        return { message: `Ignored event: ${callType}` };
    }
);

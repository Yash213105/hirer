import express from "express";
import { ENV } from "./lib/env.js";
import cors from "cors";
import { connectDB } from "./lib/db.js";
import { serve } from "inngest/express";
import { inngest } from "./lib/inngest.js";
import { syncUserCreation, syncStreamEvents } from "./lib/inngest-functions.js";
import webhookRoutes from "./routes/webhook.route.js";
import streamRoutes from "./routes/stream.route.js";
import interviewRoutes from "./routes/interview.route.js";

const app= express()
app.use("/api/webhooks/clerk", webhookRoutes);
app.use("/api/webhooks/stream", streamRoutes);

app.use(express.json())
app.use(cors({origin:ENV.CLIENT_URL, Credential:true}))

app.use("/api/interviews", interviewRoutes);

console.log(ENV.PORT);
console.log(ENV.DB_URL);

app.use("/api/inngest", serve({ client: inngest, functions: [syncUserCreation, syncStreamEvents] }));
app.get("/", (req, res)=> {
    res.status(200).json({msg:"API is up and running"});
});

const startServer = async() =>{
    try {
        await connectDB()
        app.listen(ENV.PORT,()=> {
        console.log(`server is running on http://localhost:${ENV.PORT}`)});

    } catch (error) {
        console.error("error starting the server",error)
    }
};
startServer();
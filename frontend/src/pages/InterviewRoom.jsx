import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { StreamVideoClient, StreamVideo, StreamCall } from "@stream-io/video-react-sdk";
import CodeEditor from "../components/CodeEditor";
import VideoCallLayout from "../components/VideoCallLayout";

const API_KEY = import.meta.env.VITE_STREAM_API_KEY;

export default function InterviewRoom() {
  const { id } = useParams();
  const { user, isLoaded } = useUser();
  const navigate = useNavigate();

  const [client, setClient] = useState(null);
  const [call, setCall] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isLoaded || !user) return;
    if (!API_KEY) {
      setError("Stream API Key missing from frontend .env (VITE_STREAM_API_KEY)");
      return;
    }

    const initCall = async () => {
      try {
        const res = await fetch(`http://localhost:5001/api/interviews/stream-token?userId=${user.id}`);
        if (!res.ok) throw new Error("Failed to fetch stream token");

        const { token } = await res.json();

        const streamClient = new StreamVideoClient({
          apiKey: API_KEY,
          user: {
            id: user.id,
            name: user.fullName || "Guest",
            image: user.imageUrl,
          },
          token,
        });

        const streamCall = streamClient.call("default", id);
        await streamCall.join({ create: true });

        setClient(streamClient);
        setCall(streamCall);
      } catch (err) {
        console.error(err);
        setError(err.message);
      }
    };

    initCall();

    return () => {
      if (call) call.leave().catch(console.error);
      if (client) client.disconnectUser().catch(console.error);
    };
  }, [isLoaded, user, id]);

  if (!isLoaded) return <div className="h-screen flex items-center justify-center bg-[#0a0a0a] text-white font-mono text-sm">Loading Auth...</div>;
  if (!user) {
    navigate("/");
    return null;
  }
  if (error) return <div className="h-screen flex items-center justify-center bg-[#1a0a0a] text-red-500 font-mono text-sm p-4 text-center border-t-2 border-red-500">{error}</div>;
  if (!client || !call) return (
    <div className="h-screen flex flex-col items-center justify-center bg-[#0a0a0a] text-white">
      <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="font-mono text-slate-400 text-sm">Joining secured environment: {id}</p>
    </div>
  );

  return (
    <div className="flex h-screen w-full bg-[#0a0a0a] overflow-hidden font-sans selection:bg-indigo-500/30">
      <StreamVideo client={client}>
        <StreamCall call={call}>
          {/* Left Split: Collaborative Editor */}
          <div className="w-full lg:w-1/2 h-full flex flex-col bg-[#0a0a0a]">
            {/* Minimal Header */}
            <div className="bg-[#0a0a0a] text-slate-300 px-4 py-3 font-medium border-b border-white/10 flex justify-between items-center z-10 box-border">
              <span className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></div>
                Integrated Workspace
              </span>
              <div className="flex items-center gap-4">
                <button onClick={() => navigate('/dashboard')} className="text-xs text-slate-500 hover:text-white transition-colors cursor-pointer uppercase tracking-widest font-bold">Leave</button>
                <span className="text-xs bg-white/5 border border-white/10 px-2.5 py-1 rounded-md text-slate-400 font-mono">{id}</span>
              </div>
            </div>
            <div className="flex-grow relative border-r border-white/10">
              <CodeEditor roomId={id} />
            </div>
          </div>

          {/* Right Split: Video Grid */}
          <div className="w-full lg:w-1/2 h-full flex flex-col bg-black relative z-20">
            <VideoCallLayout />
          </div>
        </StreamCall>
      </StreamVideo>
    </div>
  );
}

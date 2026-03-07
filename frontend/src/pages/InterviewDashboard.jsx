import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { Video, Plus, Calendar, Clock, Copy, Check, ChevronRight, Briefcase, UserCircle } from "lucide-react";

export default function InterviewDashboard() {
  const { user, isLoaded } = useUser();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [interviewId, setInterviewId] = useState("");
  const [isUpdatingRole, setIsUpdatingRole] = useState(false);

  // Read role from user metadata
  const role = user?.unsafeMetadata?.role;

  const handleRoleSelection = async (selectedRole) => {
    try {
      setIsUpdatingRole(true);
      await user.update({
        unsafeMetadata: { role: selectedRole }
      });
    } catch (err) {
      console.error("Error setting role:", err);
    } finally {
      setIsUpdatingRole(false);
    }
  };

  const handleCreateInterview = () => {
    const newId = Math.random().toString(36).substring(2, 10);
    setInterviewId(newId);
  };

  const handleJoinInterview = (e) => {
    e.preventDefault();
    if (!interviewId.trim()) return;
    navigate(`/interview/${interviewId.trim()}`);
  };

  const copyToClipboard = () => {
    const url = `${window.location.origin}/interview/${interviewId}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isLoaded) return <div className="min-h-screen flex items-center justify-center font-mono text-slate-400">Loading your profile...</div>;

  // --- ROLE SELECTION VIEW ---
  if (!role) {
    return (
      <div className="max-w-4xl mx-auto py-16 px-4 animate-fade-in flex flex-col items-center justify-center min-h-[70vh]">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight text-center">Join <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500">Hirer Platform</span></h1>
        <p className="text-slate-500 mb-12 text-lg text-center font-medium max-w-xl leading-relaxed">To personalize your workspace, please let us know how you'll be using this application.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-3xl">
          {/* Recruiter Card */}
          <button 
            onClick={() => handleRoleSelection("recruiter")}
            disabled={isUpdatingRole}
            className="group relative bg-white/70 backdrop-blur-md p-10 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-indigo-300 transition-all text-left flex flex-col items-center text-center cursor-pointer overflow-hidden disabled:opacity-50"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="bg-indigo-50 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 text-indigo-600 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 shadow-sm">
               <Briefcase className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3 relative z-10">I'm a Recruiter</h2>
            <p className="text-slate-500 text-sm relative z-10 leading-relaxed">I want to create technical interview sessions, invite candidates, and conduct live coding assessments.</p>
          </button>

          {/* Candidate Card */}
          <button 
            onClick={() => handleRoleSelection("candidate")}
            disabled={isUpdatingRole}
            className="group relative bg-white/70 backdrop-blur-md p-10 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-cyan-300 transition-all text-left flex flex-col items-center text-center cursor-pointer overflow-hidden disabled:opacity-50"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="bg-cyan-50 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 text-cyan-600 group-hover:scale-110 group-hover:bg-cyan-600 group-hover:text-white transition-all duration-300 shadow-sm">
               <UserCircle className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3 relative z-10">I'm a Candidate</h2>
            <p className="text-slate-500 text-sm relative z-10 leading-relaxed">I have an interview invite link and need to join a session to demonstrate my coding skills.</p>
          </button>
        </div>
      </div>
    );
  }

  // --- DASHBOARD VIEW ---
  return (
    <div className="max-w-6xl mx-auto py-8 px-4 animate-fade-in">
      <div className="mb-10 flex">
        <div className="relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-lg blur opacity-25"></div>
          <div className="relative bg-white/50 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/60 shadow-sm inline-block">
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500">Dashboard</span></h1>
            <p className="text-slate-500 mt-1 font-medium hover:text-slate-700 transition-colors">
              Welcome back, {user?.firstName || "User"}. {role === "recruiter" ? "Manage your sessions." : "Ready for your interview?"}
            </p>
          </div>
        </div>
      </div>

      <div className={`grid grid-cols-1 ${role === "recruiter" ? "lg:grid-cols-12 gap-8" : "max-w-3xl mx-auto gap-8"} items-start`}>
        
        {/* Left Column: Actions (RECRUITER ONLY) */}
        {role === "recruiter" && (
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white/80 backdrop-blur-lg p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col items-center justify-center text-center py-16 transition-all hover:shadow-2xl hover:shadow-indigo-500/10 h-full group">
              <div className="relative mb-8">
                 <div className="absolute inset-0 bg-blue-400 blur-xl opacity-20 rounded-full group-hover:opacity-40 transition-opacity"></div>
                 <div className="bg-gradient-to-b from-indigo-50 to-white w-20 h-20 rounded-full flex items-center justify-center relative shadow-inner border border-indigo-100/50">
                   <Video className="w-8 h-8 text-indigo-600" />
                 </div>
              </div>
              
              <h2 className="text-2xl font-bold text-slate-900 mb-3 tracking-tight">New Interview Session</h2>
              <p className="text-slate-500 mb-10 max-w-sm text-sm">
                Launch an instant, high-performance interview room equipped with a collaborative IDE and HD voice/video.
              </p>

              {interviewId ? (
                <div className="w-full max-w-sm animate-fade-in-up">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 text-left">Share link with candidate</p>
                  <div className="flex items-center gap-2 mb-6 group/input relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-xl blur opacity-20 group-hover/input:opacity-40 transition-opacity"></div>
                    <input
                      type="text"
                      readOnly
                      value={`${window.location.origin}/interview/${interviewId}`}
                      className="relative w-full bg-white border border-slate-200 rounded-xl pl-4 pr-12 py-3 text-sm text-slate-600 focus:outline-none shadow-sm"
                    />
                    <button
                      onClick={copyToClipboard}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-2 hover:bg-slate-100 rounded-lg text-slate-600 transition-colors z-10"
                      title="Copy link"
                    >
                      {copied ? <Check className="w-4 h-4 text-green-600 relative" /> : <Copy className="w-4 h-4 hover:scale-110 transition-transform relative" />}
                    </button>
                  </div>
                  <button
                    onClick={() => navigate(`/interview/${interviewId}`)}
                    className="w-full relative overflow-hidden group/btn bg-slate-900 text-white font-medium py-4 px-4 rounded-xl transition-all shadow-lg hover:shadow-indigo-500/25 flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-cyan-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                    <Video className="w-5 h-5 relative z-10" />
                    <span className="relative z-10">Join Room Now</span>
                    <ChevronRight className="w-5 h-5 relative z-10 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleCreateInterview}
                  className="group relative overflow-hidden bg-slate-900 hover:bg-slate-800 text-white font-medium py-4 px-8 rounded-xl transition-all flex items-center gap-3 cursor-pointer shadow-lg shadow-slate-900/20 active:scale-[0.98] w-full max-w-sm justify-center"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 opacity-0 group-hover:opacity-20 transition-opacity"></div>
                  <Plus className="w-5 h-5 relative z-10 transition-transform group-hover:rotate-90" />
                  <span className="relative z-10">Generate Link</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Right Column: Join & History (BOTH ROLES) */}
        <div className={`${role === "recruiter" ? "lg:col-span-7" : "w-full"} space-y-6`}>
          <div className="bg-white/70 backdrop-blur-md p-6 sm:p-8 rounded-3xl shadow-sm border border-slate-200/60 hover:border-slate-300/80 transition-colors">
            <h3 className="text-lg font-bold text-slate-900 mb-5 flex items-center gap-2">
              <svg className="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
              Join Existing Session
            </h3>
            <form onSubmit={handleJoinInterview} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                 <input
                   type="text"
                   placeholder="Enter Interview ID or dynamic URL..."
                   value={interviewId}
                   onChange={(e) => setInterviewId(e.target.value)}
                   className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-4 py-3 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all shadow-sm inset-y-0"
                 />
              </div>
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-8 rounded-xl transition-all cursor-pointer shadow-md shadow-indigo-600/20 hover:shadow-lg hover:-translate-y-0.5"
              >
                Connect
              </button>
            </form>
          </div>

          <div className="bg-white/70 backdrop-blur-md p-6 sm:p-8 rounded-3xl shadow-sm border border-slate-200/60 flex flex-col h-full">
            <div className="flex justify-between items-center mb-6">
               <h3 className="text-lg font-bold text-slate-900">Recent Sessions</h3>
               <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700">View all</button>
            </div>
            <div className="space-y-3">
              {/* Dummy data state */}
              <div className="group flex items-center justify-between p-4 rounded-2xl border border-slate-100 bg-white hover:border-indigo-100 hover:shadow-md hover:shadow-indigo-500/5 transition-all cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 group-hover:bg-indigo-50 group-hover:border-indigo-100 transition-colors">
                    <Calendar className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm group-hover:text-indigo-900 transition-colors">Frontend Developer Interview</h4>
                    <div className="flex items-center gap-3 mt-1 text-xs text-slate-500 font-medium">
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Yesterday, 2:00 PM</span>
                      <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>Completed</span>
                    </div>
                  </div>
                </div>
                <button className="opacity-0 group-hover:opacity-100 transition-opacity p-2 text-slate-400 hover:text-indigo-600">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
              <div className="group flex items-center justify-between p-4 rounded-2xl border border-slate-100 bg-white hover:border-indigo-100 hover:shadow-md hover:shadow-indigo-500/5 transition-all cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 group-hover:bg-indigo-50 group-hover:border-indigo-100 transition-colors">
                    <Calendar className="w-5 h-5 text-slate-400 group-hover:text-indigo-600 transition-colors" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm group-hover:text-indigo-900 transition-colors">Backend System Design</h4>
                    <div className="flex items-center gap-3 mt-1 text-xs text-slate-500 font-medium">
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Mar 1, 10:00 AM</span>
                      <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>Completed</span>
                    </div>
                  </div>
                </div>
                <button className="opacity-0 group-hover:opacity-100 transition-opacity p-2 text-slate-400 hover:text-indigo-600">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

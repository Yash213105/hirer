import { Link } from "react-router-dom";
import { Video, Code2, Terminal, Sparkles } from "lucide-react";

const LandingPage = () => {
  return (
    <div className="flex flex-col items-center justify-center flex-grow mt-12 mb-20 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl mix-blend-multiply animate-pulse"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl mix-blend-multiply animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="text-center max-w-5xl mx-auto px-4 relative z-10 w-full">
        {/* Subtle badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50/80 backdrop-blur-md text-indigo-600 text-xs font-semibold tracking-wide uppercase shadow-[0_0_15px_rgba(99,102,241,0.2)] border border-indigo-100 mb-8 hover:scale-105 transition-transform cursor-pointer">
          <Sparkles className="w-4 h-4 text-indigo-500" />
          Next-Gen Interviewing
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-8 tracking-tight leading-tight">
          The ultimate{" "}
          <span className="relative whitespace-nowrap">
            <span className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-cyan-400 blur-lg opacity-30"></span>
            <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-400">
              Technical Interview
            </span>
          </span>{" "}
          platform
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-500 mb-12 leading-relaxed max-w-2xl mx-auto font-light">
          Conduct 1-on-1 coding interviews with live video, high-performance collaborative code editors, and real-time JavaScript execution.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/dashboard"
            className="group relative flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-medium py-4 px-10 rounded-2xl text-lg transition-all hover:scale-105 active:scale-95 shadow-xl shadow-slate-900/20 cursor-pointer overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 opacity-0 group-hover:opacity-20 transition-opacity"></div>
            Start Interviewing Now
            <svg className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
        
        {/* Interactive Hero Banner */}
        <div className="mt-20 relative mx-auto w-full group" style={{ perspective: '1000px' }}>
          {/* Main IDE window */}
          <div className="relative aspect-[16/9] md:aspect-[21/9] rounded-3xl bg-slate-900/90 backdrop-blur-2xl border border-white/20 shadow-[-20px_20px_60px_-15px_rgba(0,0,0,0.3)] overflow-hidden flex transform transition-transform duration-700 md:group-hover:rotate-x-2 md:group-hover:-rotate-y-2 group-hover:scale-[1.02]">
             
             {/* Left Panel: Code */}
             <div className="w-[60%] border-r border-slate-700/50 flex flex-col items-start text-left bg-[#0a0a0a]">
                <div className="w-full flex items-center gap-2 px-4 py-3 bg-[#1e1e1e] border-b border-slate-800/80">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                  <div className="w-px h-4 bg-slate-700 mx-2"></div>
                  <span className="text-xs text-slate-400 font-mono flex items-center gap-1.5 px-2 bg-slate-800/50 rounded"><Code2 className="w-3 h-3"/> solution.js</span>
                </div>
                <div className="p-4 md:p-6 font-mono text-xs md:text-sm leading-relaxed text-slate-300 w-full h-full relative overflow-hidden">
                  <div className="absolute top-0 bottom-0 left-6 w-px bg-slate-800 hidden md:block"></div>
                  <p><span className="text-indigo-400">function</span> <span className="text-blue-300">fibonacci</span>(n) <span className="text-amber-300">{`{`}</span></p>
                  <p className="ml-4 md:ml-6"><span className="text-indigo-400">if</span> (n &lt;= <span className="text-orange-400">1</span>) <span className="text-indigo-400">return</span> n;</p>
                  <p className="ml-4 md:ml-6"><span className="text-indigo-400">return</span> <span className="text-blue-300">fibonacci</span>(n - <span className="text-orange-400">1</span>) + <span className="text-blue-300">fibonacci</span>(n - <span className="text-orange-400">2</span>);</p>
                  <p><span className="text-amber-300">{`}`}</span></p>
                  <br/>
                  <p className="flex items-center gap-2"><span className="text-slate-500">// Candidate is typing</span> <span className="w-1.5 h-4 bg-indigo-500 animate-pulse inline-block"></span></p>

                  <div className="absolute bottom-4 right-4 md:bottom-6 md:right-6 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-md flex items-center gap-2 text-emerald-400 text-xs shadow-lg shadow-emerald-500/10">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                    Tests Passed: 14/14
                  </div>
                </div>
             </div>

             {/* Right Panel: Video / Call */}
             <div className="w-[40%] bg-black flex flex-col relative overflow-hidden">
                 {/* Video 1 (Interviewer) */}
                 <div className="w-full h-1/2 border-b border-slate-800 relative bg-slate-800 flex items-center justify-center overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600" alt="Interviewer" className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-700" />
                    <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] md:text-xs text-white font-medium border border-white/10 flex items-center gap-1.5">
                       <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                       You (Interviewer)
                    </div>
                 </div>
                 {/* Video 2 (Candidate) */}
                 <div className="w-full h-1/2 relative bg-slate-800 flex items-center justify-center overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&q=80&w=600" alt="Candidate" className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-700" />
                    <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] md:text-xs text-white font-medium border border-white/10 flex items-center gap-1.5">
                       <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                       Candidate
                    </div>
                    {/* Floating Audio Waveform */}
                    <div className="absolute bottom-4 right-3 flex items-end gap-1 h-3">
                       <div className="w-0.5 h-full bg-emerald-400 animate-[pulse_1s_ease-in-out_infinite]"></div>
                       <div className="w-0.5 h-1/2 bg-emerald-400 animate-[pulse_1.2s_ease-in-out_infinite_0.1s]"></div>
                       <div className="w-0.5 h-3/4 bg-emerald-400 animate-[pulse_0.8s_ease-in-out_infinite_0.2s]"></div>
                       <div className="w-0.5 h-full bg-emerald-400 animate-[pulse_1.1s_ease-in-out_infinite_0.3s]"></div>
                    </div>
                 </div>
             </div>
          </div>

          {/* Floating UI Elements */}
          <div className="absolute -left-12 top-1/4 bg-white p-3 md:p-4 rounded-xl shadow-2xl border border-slate-100 hidden sm:flex items-center gap-2 md:gap-3 transform -rotate-6 group-hover:-rotate-3 group-hover:-translate-y-2 transition-all duration-500 animate-[bounce_4s_infinite]">
             <div className="bg-indigo-100 p-2 md:p-2.5 rounded-full text-indigo-600">
               <Video className="w-4 h-4 md:w-5 md:h-5"/>
             </div>
             <div className="text-left">
               <p className="text-xs md:text-sm font-bold text-slate-800 leading-tight">Ultra-low Latency</p>
               <p className="text-[10px] md:text-xs text-slate-500">HD Video & Audio</p>
             </div>
          </div>

          <div className="absolute -right-8 top-1/2 bg-white p-3 md:p-4 rounded-xl shadow-2xl border border-slate-100 hidden sm:flex items-center gap-2 md:gap-3 transform rotate-6 group-hover:rotate-3 group-hover:-translate-y-2 transition-all duration-500 animate-[bounce_5s_infinite_1s]">
             <div className="bg-emerald-100 p-2 md:p-2.5 rounded-full text-emerald-600">
               <Terminal className="w-4 h-4 md:w-5 md:h-5"/>
             </div>
             <div className="text-left">
               <p className="text-xs md:text-sm font-bold text-slate-800 leading-tight">Live Execution</p>
               <p className="text-[10px] md:text-xs text-slate-500">Javascript Runtime</p>
             </div>
          </div>
        </div>

        {/* Feature grid below */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32 text-left">
           <div className="bg-white/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
             <div className="bg-indigo-50 w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-indigo-600">
               <Video className="w-6 h-6" />
             </div>
             <h3 className="text-xl font-bold text-slate-900 mb-2">Integrated Video</h3>
             <p className="text-slate-500">Built on Stream's global edge network for flawless 1-on-1 audio and video communication.</p>
           </div>
           <div className="bg-white/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
             <div className="bg-cyan-50 w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-cyan-600">
               <Code2 className="w-6 h-6" />
             </div>
             <h3 className="text-xl font-bold text-slate-900 mb-2">VS Code Engine</h3>
             <p className="text-slate-500">Powered by Monaco Editor. Enjoy syntax highlighting, intellisense, and a familiar coding environment.</p>
           </div>
           <div className="bg-white/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
             <div className="bg-purple-50 w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-purple-600">
               <Terminal className="w-6 h-6" />
             </div>
             <h3 className="text-xl font-bold text-slate-900 mb-2">Browser Execution</h3>
             <p className="text-slate-500">Run code directly in the browser with an interactive terminal output window.</p>
           </div>
        </div>

      </div>
    </div>
  );
};

export default LandingPage;

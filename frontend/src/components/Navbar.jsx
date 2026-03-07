import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  const isInterviewRoom = location.pathname.startsWith('/interview/');
  
  // If we are in the interview room, don't show the standard sticky navbar
  if (isInterviewRoom) return null;

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-slate-200/50 transition-all duration-300">
      <div className="container mx-auto px-6 h-16 flex justify-between items-center">
        <Link to="/" className="text-xl font-extrabold tracking-tight text-slate-900 flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white shadow-md group-hover:shadow-indigo-500/25 transition-all">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          </div>
          Hirer
        </Link>
        <div>
          <SignedOut>
            <SignInButton mode="modal">
              <button className="bg-slate-900 hover:bg-slate-800 text-white font-medium py-2 px-5 rounded-full transition-all shadow-sm hover:shadow-md cursor-pointer text-sm">
                Sign in
              </button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            <div className="flex gap-6 items-center">
              <Link to="/dashboard" className="text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors">
                Dashboard
              </Link>
              <div className="h-4 w-px bg-slate-200" />
              <UserButton appearance={{ elements: { avatarBox: "w-8 h-8 shadow-sm border border-slate-100" } }} />
            </div>
          </SignedIn>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

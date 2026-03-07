import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const AppLayout = () => {
  return (
    <div className="min-h-screen bg-slate-50 relative flex flex-col font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Aesthetic Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-indigo-500/10 blur-[120px]" />
        <div className="absolute top-[20%] -right-[10%] w-[30%] h-[30%] rounded-full bg-cyan-400/10 blur-[120px]" />
        <div className="absolute bottom-[0%] left-[20%] w-[30%] h-[30%] rounded-full bg-purple-500/5 blur-[120px]" />
      </div>

      <Navbar />
      
      {/* Added pt-20 to account for fixed navbar */}
      <main className="flex-grow container mx-auto px-4 pt-28 pb-12 relative z-10 flex flex-col">
        <Outlet />
      </main>
      
      <footer className="py-8 text-center text-slate-400 border-t border-slate-200/50 relative z-10 bg-slate-50/50 backdrop-blur-sm mt-auto">
        <p className="text-sm">© 2024 Hirer platform. Built for modern teams.</p>
      </footer>
    </div>
  );
};

export default AppLayout;

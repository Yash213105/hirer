import { useUser } from "@clerk/clerk-react";

const OnboardingPage = () => {
  const { user, isLoaded } = useUser();

  if (!isLoaded) {
    return <div className="text-center py-10">Loading...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow mt-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-900">Dashboard</h1>
      <p className="text-lg text-gray-600 mb-4">
        Welcome back, <span className="font-semibold text-gray-800">{user?.firstName || "User"}</span>!
      </p>
      
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border border-gray-200 p-6 rounded-lg text-center hover:shadow-md transition">
            <h2 className="text-xl font-bold text-gray-800 mb-2">Candidate Profile</h2>
            <p className="text-gray-600 mb-4 text-sm">Update your resume and apply to jobs</p>
            <button className="bg-blue-100 text-blue-700 font-semibold py-2 px-4 rounded w-full hover:bg-blue-200 transition">Update Profile</button>
        </div>
        
        <div className="border border-gray-200 p-6 rounded-lg text-center hover:shadow-md transition">
            <h2 className="text-xl font-bold text-gray-800 mb-2">Employer Profile</h2>
            <p className="text-gray-600 mb-4 text-sm">Post new jobs and manage candidates</p>
            <button className="bg-green-100 text-green-700 font-semibold py-2 px-4 rounded w-full hover:bg-green-200 transition">Manage Postings</button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import LandingPage from "./pages/LandingPage";
import InterviewDashboard from "./pages/InterviewDashboard";
import InterviewRoom from "./pages/InterviewRoom";
import "@stream-io/video-react-sdk/dist/css/styles.css";
import "./App.css";

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <LandingPage />,
      },
      {
        path: "/dashboard",
        element: <InterviewDashboard />,
      },
    ],
  },
  {
    path: "/interview/:id",
    element: <InterviewRoom />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;

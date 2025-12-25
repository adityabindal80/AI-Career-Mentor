import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/register";

import Layout from "./components/Layout";
import AuthLayout from "./components/AuthLayout";

import Dashboard from "./pages/Dashboard";
import CreateProfile from "./pages/CreateProfile";
import UploadResume from "./pages/UploadResume";
import JobSuggestion from "./pages/JobSuggestion";
import SkillRecommendation from "./pages/SkillRecommendation";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Security from "./pages/Security";
import Terms from "./pages/Terms";
import HelpCenter from "./pages/HelpCenter";
import RoadmapGuide from "./pages/RoadmapGuide";
import InterviewPrep from "./pages/InterviewPrep";
import Community from "./pages/Community";
function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* AUTH pages (centered) */}
          <Route element={<AuthLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          {/* PROTECTED pages (Navbar + container) */}
          <Route element={<Layout />}>
            <Route path="/help" element={<HelpCenter />} />
            <Route path="/roadmap" element={<RoadmapGuide />} />
            <Route path="/interview-prep" element={<InterviewPrep />} />
            <Route path="/community" element={<Community />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/PrivacyPolicy" element={<PrivacyPolicy />} />
            <Route path="/Terms" element={<Terms />} />
            <Route path="/Security" element={<Security />} />
            <Route path="/profile/create" element={<CreateProfile />} />
            <Route path="/upload-resume" element={<UploadResume />} />
            <Route path="/job-suggestion" element={<JobSuggestion />} />
            <Route path="/skill-recommendation" element={<SkillRecommendation />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import JobDetails from './pages/JobDetails';
import Applications from './pages/Applications';
import RecruiterLogin from './pages/RecruiterLogin';
import RecruiterDashboard from './pages/RecruiterDashboard';
import PostJob from './pages/PostJob';
import ManageJobs from './pages/ManageJobs';
import ViewApplications from './pages/ViewApplications';
import { useUser } from '@clerk/clerk-react';

function App() {
  const { user } = useUser();

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Navbar visible on all public/user pages, maybe conditional for recruiter dashboard if independent layout */}
      <Navbar />

      <main className="container mx-auto px-4 py-6">
        <Routes>
          {/* Public & User */}
          <Route path="/" element={<Home />} />
          <Route path="/apply-job/:id" element={<JobDetails />} />
          <Route path="/applications" element={<Applications />} />

          {/* Recruiter */}
          <Route path="/recruiter/login" element={<RecruiterLogin />} />
          <Route path="/recruiter/dashboard" element={<RecruiterDashboard />}>
            <Route path="post-job" element={<PostJob />} />
            <Route path="manage-jobs" element={<ManageJobs />} />
            <Route path="view-applications" element={<ViewApplications />} />
          </Route>
        </Routes>
      </main>
    </div>
  );
}

export default App;

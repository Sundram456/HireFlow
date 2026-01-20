import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { PlusSquare, LayoutList, Users } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const RecruiterDashboard = () => {
    const { company } = useAppContext();
    const navigate = useNavigate();

    // Protect route if not company
    React.useEffect(() => {
        if (!company && !localStorage.getItem('companyToken')) {
            navigate('/recruiter/login');
        }
    }, [company, navigate]);

    return (
        <div className="flex flex-col md:flex-row gap-6 min-h-[80vh]">
            {/* Sidebar */}
            <aside className="w-full md:w-64 flex-shrink-0">
                <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 sticky top-24">
                    <div className="flex flex-col space-y-2">
                        <NavLink
                            to="post-job"
                            className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg transition ${isActive ? 'bg-indigo-50 text-primary font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
                        >
                            <PlusSquare size={20} />
                            Post a Job
                        </NavLink>
                        <NavLink
                            to="manage-jobs"
                            className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg transition ${isActive ? 'bg-indigo-50 text-primary font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
                        >
                            <LayoutList size={20} />
                            Manage Jobs
                        </NavLink>
                        <NavLink
                            to="view-applications"
                            className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg transition ${isActive ? 'bg-indigo-50 text-primary font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
                        >
                            <Users size={20} />
                            View Applications
                        </NavLink>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
                <Outlet />
            </div>
        </div>
    );
};

export default RecruiterDashboard;

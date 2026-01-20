import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUser, UserButton } from '@clerk/clerk-react';
import { useAppContext } from '../context/AppContext';

const Navbar = () => {
    const { user, isSignedIn } = useUser();
    const { company, setCompanyToken, setCompany } = useAppContext();
    const navigate = useNavigate();

    const handleRecruiterLogout = () => {
        setCompanyToken(null);
        setCompany(null);
        localStorage.removeItem('companyToken');
        navigate('/');
    };

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="text-2xl font-bold text-primary">JobPortal</Link>
                    </div>

                    <div className="flex items-center space-x-4">
                        {/* If Company Logged In */}
                        {company ? (
                            <div className="flex items-center gap-4">
                                <span className="text-gray-700">Hi, {company.name}</span>
                                <Link to="/recruiter/dashboard/manage-jobs" className="text-gray-600 hover:text-primary">Dashboard</Link>
                                <button onClick={handleRecruiterLogout} className="text-sm border border-gray-300 px-3 py-1.5 rounded-md hover:bg-gray-50">Logout</button>
                                {company.image && <img src={company.image} alt="Logo" className="w-8 h-8 rounded-full object-cover" />}
                            </div>
                        ) : (
                            /* If User Logged In (Clerk) or Guest */
                            <div className="flex items-center gap-4">
                                <Link to="/recruiter/login" className="text-sm text-gray-600 hover:text-primary">Recruiter Login</Link>

                                {isSignedIn ? (
                                    <div className="flex items-center gap-4">
                                        <Link to="/applications" className="text-gray-600 hover:text-primary">My Applications</Link>
                                        <UserButton />
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-2">
                                        {/* Clerk typically handles login via their components or redirect, using a simple Link to sign-in page usually handled by Clerk */}
                                        {/* Using a custom button that likely triggers Clerk modal or redirect would be ideal, but for now assuming standard flows */}
                                        <Link to="/sign-in" className="text-sm bg-primary text-white px-4 py-2 rounded-full hover:bg-indigo-700 transition">Login</Link>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

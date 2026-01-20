import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useUser } from '@clerk/clerk-react';
import axios from 'axios';
import { useAppContext } from '../context/AppContext';
import { MapPin, Briefcase, DollarSign, Clock } from 'lucide-react';

const JobDetails = () => {
    const { id } = useParams();
    const { isLoaded, isSignedIn, user } = useUser();
    const { backendUrl } = useAppContext();
    const [job, setJob] = useState(null);
    const [isApplied, setIsApplied] = useState(false);

    useEffect(() => {
        fetchJob();
        checkIfApplied();
    }, [id, user]);

    const fetchJob = async () => {
        try {
            const { data } = await axios.get(`${backendUrl}/jobs/${id}`);
            if (data.success) {
                setJob(data.job);
            }
        } catch (error) {
            console.error(error);
        }
    };

    const checkIfApplied = async () => {
        // This would require an endpoint to check if user applied to specific job, or fetch all user applications and check
        // For now, simpler to fetch all applications and check
        if (isSignedIn && user) {
            /* 
              const { data } = await axios.get(`${backendUrl}/users/applications`, { headers: { Authorization: `Bearer token` }});
               // ... check if id in data.applications
            */
        }
    };

    const applyHandler = async () => {
        if (!isSignedIn) {
            // Redirect to login or show toast
            return alert("Please sign in to apply");
        }

        try {
            const token = await window.Clerk.session.getToken();
            const { data } = await axios.post(`${backendUrl}/users/apply`,
                { jobId: id },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            if (data.success) {
                alert("Applied Successfully!");
                setIsApplied(true);
            }
        } catch (error) {
            alert(error.response?.data?.message || "Failed to apply");
        }
    };

    if (!job) return <div className="p-10 text-center">Loading...</div>;

    return (
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm border border-gray-100 p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 border-b pb-8">
                <div className="flex items-center gap-6">
                    <img src={job.companyId.image || "https://via.placeholder.com/80"} alt="Logo" className="w-20 h-20 rounded-lg object-contain bg-gray-50 p-2 border" />
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">{job.title}</h1>
                        <div className="flex items-center gap-2 mt-2 text-gray-600">
                            <Link to="#" className="font-medium hover:underline">{job.companyId.name}</Link>
                        </div>
                    </div>
                </div>
                <div className="flex gap-4">
                    <button onClick={applyHandler} disabled={isApplied} className={`px-8 py-3 rounded-lg font-medium text-white transition ${isApplied ? 'bg-green-600' : 'bg-primary hover:bg-indigo-700'}`}>
                        {isApplied ? 'Applied' : 'Apply Now'}
                    </button>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-8">
                    <div>
                        <h2 className="text-xl font-bold mb-4">Job Description</h2>
                        <div className="prose max-w-none text-gray-700" dangerouslySetInnerHTML={{ __html: job.description }}></div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-gray-50 p-6 rounded-lg border border-gray-100 space-y-4">
                        <h3 className="font-semibold text-lg border-b pb-2">Job Overview</h3>
                        <div className="flex items-center gap-3 text-gray-600">
                            <MapPin className="w-5 h-5 text-gray-400" />
                            <div>
                                <p className="text-xs text-gray-400">Location</p>
                                <p className="font-medium">{job.location}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 text-gray-600">
                            <DollarSign className="w-5 h-5 text-gray-400" />
                            <div>
                                <p className="text-xs text-gray-400">Salary</p>
                                <p className="font-medium">{job.salary}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 text-gray-600">
                            <Briefcase className="w-5 h-5 text-gray-400" />
                            <div>
                                <p className="text-xs text-gray-400">Level</p>
                                <p className="font-medium">{job.level}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 text-gray-600">
                            <Clock className="w-5 h-5 text-gray-400" />
                            <div>
                                <p className="text-xs text-gray-400">Posted</p>
                                <p className="font-medium">{new Date(job.date).toLocaleDateString()}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JobDetails;

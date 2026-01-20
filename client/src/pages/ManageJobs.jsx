import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAppContext } from '../context/AppContext';
import { Eye, EyeOff } from 'lucide-react';

const ManageJobs = () => {
    const { backendUrl, companyToken } = useAppContext();
    const [jobs, setJobs] = useState([]);

    useEffect(() => {
        if (companyToken) {
            fetchCompanyJobs();
        }
    }, [companyToken]);

    const fetchCompanyJobs = async () => {
        try {
            const { data } = await axios.get(`${backendUrl}/jobs/company/posted`, {
                headers: { Authorization: `Bearer ${companyToken}` }
            });
            if (data.success) {
                setJobs(data.jobs);
            }
        } catch (error) {
            console.error(error);
        }
    };

    const toggleVisibility = async (id) => {
        try {
            const { data } = await axios.post(`${backendUrl}/jobs/visibility`,
                { id },
                { headers: { Authorization: `Bearer ${companyToken}` } }
            );
            if (data.success) {
                fetchCompanyJobs();
            }
        } catch (error) {
            alert("Failed to change visibility");
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold mb-6 text-gray-800">Manage Jobs</h2>
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Applicants</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Visible</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {jobs.map((job) => (
                            <tr key={job._id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{job.title}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(job.date).toLocaleDateString()}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{job.location}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">0</td> {/* Could fetch count */}
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <button onClick={() => toggleVisibility(job._id)} className="text-gray-500 hover:text-primary transition">
                                        {job.visible ? <Eye size={20} /> : <EyeOff size={20} />}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageJobs;

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAppContext } from '../context/AppContext';
import { FileText, Check, X } from 'lucide-react';

const ViewApplications = () => {
    const { backendUrl, companyToken } = useAppContext();
    const [applications, setApplications] = useState([]);

    useEffect(() => {
        if (companyToken) {
            fetchApplications();
        }
    }, [companyToken]);

    const fetchApplications = async () => {
        try {
            const { data } = await axios.get(`${backendUrl}/applications/company`, {
                headers: { Authorization: `Bearer ${companyToken}` }
            });
            if (data.success) {
                setApplications(data.applications.reverse());
            }
        } catch (error) {
            console.error(error);
        }
    };

    const changeStatus = async (id, status) => {
        try {
            const { data } = await axios.post(`${backendUrl}/applications/status`,
                { id, status },
                { headers: { Authorization: `Bearer ${companyToken}` } }
            );
            if (data.success) {
                fetchApplications();
            }
        } catch (error) {
            alert("Failed to update status");
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold mb-6 text-gray-800">Applications</h2>
            <div className="space-y-4">
                {applications.length > 0 ? applications.map((app) => (
                    <div key={app._id} className="border border-gray-100 rounded-lg p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:shadow-sm transition">
                        <div className="flex items-start gap-4">
                            <img src={app.userId.image || "https://via.placeholder.com/50"} alt="" className="w-12 h-12 rounded-full object-cover" />
                            <div>
                                <h3 className="font-semibold text-gray-900">{app.userId.name}</h3>
                                <p className="text-sm text-gray-500">{app.jobId.title}</p>
                                <div className="mt-2 flex items-center gap-4 text-sm">
                                    <span className="text-gray-500">{app.userId.email}</span>
                                    {app.userId.resume && (
                                        <a href={app.userId.resume} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-primary hover:underline">
                                            <FileText size={16} /> Resume
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            {app.status === 'Pending' ? (
                                <>
                                    <button onClick={() => changeStatus(app._id, 'Accepted')} className="p-2 text-green-600 hover:bg-green-50 rounded-full transition" title="Accept">
                                        <Check size={20} />
                                    </button>
                                    <button onClick={() => changeStatus(app._id, 'Rejected')} className="p-2 text-red-600 hover:bg-red-50 rounded-full transition" title="Reject">
                                        <X size={20} />
                                    </button>
                                </>
                            ) : (
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${app.status === 'Accepted' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                    {app.status}
                                </span>
                            )}
                        </div>
                    </div>
                )) : (
                    <p className="text-gray-500 text-center py-10">No applications found.</p>
                )}
            </div>
        </div>
    );
};

export default ViewApplications;

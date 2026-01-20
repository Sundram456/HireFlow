import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import axios from 'axios';
import { Search, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    const { backendUrl } = useAppContext();
    const [jobs, setJobs] = useState([]);
    const [searchTitle, setSearchTitle] = useState('');
    const [searchLocation, setSearchLocation] = useState('');

    // Filters
    const [filterCategory, setFilterCategory] = useState([]);
    const [filterLocation, setFilterLocation] = useState([]);

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            const { data } = await axios.get(`${backendUrl}/jobs`);
            if (data.success) {
                setJobs(data.jobs);
            }
        } catch (error) {
            console.error(error);
        }
    };

    // Filter Logic (Frontend for simplicity, or backend query)
    const filteredJobs = jobs.filter(job => {
        const matchTitle = job.title.toLowerCase().includes(searchTitle.toLowerCase()) || job.companyId.name.toLowerCase().includes(searchTitle.toLowerCase());
        const matchLocation = job.location.toLowerCase().includes(searchLocation.toLowerCase());
        return matchTitle && matchLocation;
    });

    return (
        <div className="space-y-8">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-primary to-indigo-800 text-white rounded-xl p-10 md:p-16 text-center shadow-xl relative overflow-hidden">
                <div className="relative z-10">
                    <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Find Your Dream Job Today</h1>
                    <p className="text-lg md:text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">Connecting talent with opportunity. Browse thousands of job listings from top companies.</p>

                    <div className="bg-white p-2 rounded-full shadow-lg max-w-3xl mx-auto flex flex-col md:flex-row items-center gap-2">
                        <div className="flex items-center flex-1 px-4 w-full border-b md:border-b-0 md:border-r border-gray-200 py-2">
                            <Search className="text-gray-400 w-5 h-5 mr-2" />
                            <input
                                type="text"
                                placeholder="Job title, keywords, or company"
                                className="w-full text-gray-700 outline-none"
                                value={searchTitle}
                                onChange={(e) => setSearchTitle(e.target.value)}
                            />
                        </div>
                        <div className="flex items-center flex-1 px-4 w-full py-2">
                            <MapPin className="text-gray-400 w-5 h-5 mr-2" />
                            <input
                                type="text"
                                placeholder="City, state, or zip code"
                                className="w-full text-gray-700 outline-none"
                                value={searchLocation}
                                onChange={(e) => setSearchLocation(e.target.value)}
                            />
                        </div>
                        <button className="bg-primary hover:bg-indigo-700 text-white px-8 py-3 rounded-full font-medium transition w-full md:w-auto">
                            Search
                        </button>
                    </div>
                </div>
                {/* Abstract Shapes */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full mix-blend-overlay filter blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary opacity-20 rounded-full mix-blend-overlay filter blur-3xl translate-x-1/2 translate-y-1/2"></div>
            </div>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar Filters */}
                <aside className="w-full md:w-1/4 space-y-6">
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                        <h3 className="font-semibold text-lg mb-4">Filters</h3>
                        {/* Add standard filters here */}
                        <div className="space-y-2">
                            <h4 className="font-medium text-gray-700">Category</h4>
                            <label className="flex items-center space-x-2 text-gray-600">
                                <input type="checkbox" className="rounded text-primary focus:ring-primary" />
                                <span>Engineering</span>
                            </label>
                            <label className="flex items-center space-x-2 text-gray-600">
                                <input type="checkbox" className="rounded text-primary focus:ring-primary" />
                                <span>Marketing</span>
                            </label>
                            <label className="flex items-center space-x-2 text-gray-600">
                                <input type="checkbox" className="rounded text-primary focus:ring-primary" />
                                <span>Design</span>
                            </label>
                        </div>
                    </div>
                </aside>

                {/* Job Listings */}
                <div className="w-full md:w-3/4">
                    <h2 className="text-2xl font-bold mb-6 text-gray-800">Latest Jobs</h2>
                    <div className="grid gap-4">
                        {filteredJobs.length > 0 ? filteredJobs.map(job => (
                            <div key={job._id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                <div className="flex items-start gap-4">
                                    <img src={job.companyId.image || "https://via.placeholder.com/50"} alt="Logo" className="w-12 h-12 rounded bg-gray-100 object-contain p-1" />
                                    <div>
                                        <h3 className="font-bold text-lg text-gray-900">{job.title}</h3>
                                        <p className="text-gray-600 text-sm">{job.companyId.name}</p>
                                        <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                                            <span className="bg-gray-100 px-2 py-1 rounded">{job.location}</span>
                                            <span className="bg-gray-100 px-2 py-1 rounded">{job.level}</span>
                                            <span className="bg-gray-100 px-2 py-1 rounded">{job.salary}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2 w-full sm:w-auto">
                                    <Link to={`/apply-job/${job._id}`} className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-center hover:bg-gray-50 transition text-sm">Details</Link>
                                    <Link to={`/apply-job/${job._id}`} className="bg-primary text-white px-4 py-2 rounded-lg text-center hover:bg-indigo-700 transition text-sm">Apply Now</Link>
                                </div>
                            </div>
                        )) : (
                            <div className="text-gray-500 text-center py-10">No jobs found matching your criteria.</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;

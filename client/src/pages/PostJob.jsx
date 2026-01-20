import React, { useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import axios from 'axios';
import { useAppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

const PostJob = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [location, setLocation] = useState('');
    const [category, setCategory] = useState('Engineering');
    const [level, setLevel] = useState('SeniorLevel');
    const [salary, setSalary] = useState('');

    const { backendUrl, companyToken } = useAppContext();
    const navigate = useNavigate();

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.post(`${backendUrl}/jobs/post`,
                { title, description, location, category, level, salary },
                { headers: { Authorization: `Bearer ${companyToken}` } }
            );

            if (data.success) {
                alert('Job Posted Successfully');
                setTitle('');
                setDescription('');
                setSalary('');
                setLocation('');
                navigate('/recruiter/dashboard/manage-jobs');
            }
        } catch (error) {
            alert("Failed to post job");
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Post a new Job</h2>
            <form onSubmit={onSubmitHandler} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Job Title</label>
                    <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Senior Frontend Developer" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                        <input type="text" value={location} onChange={e => setLocation(e.target.value)} placeholder="e.g. Remote, New York" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Salary</label>
                        <input type="text" value={salary} onChange={e => setSalary(e.target.value)} placeholder="e.g. $100k - $140k" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" />
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                        <select value={category} onChange={e => setCategory(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white">
                            <option value="Engineering">Engineering</option>
                            <option value="Marketing">Marketing</option>
                            <option value="Design">Design</option>
                            <option value="Business">Business</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Level</label>
                        <select value={level} onChange={e => setLevel(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white">
                            <option value="BeginnerLevel">Beginner Level</option>
                            <option value="IntermediateLevel">Intermediate Level</option>
                            <option value="SeniorLevel">Senior Level</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Job Description</label>
                    <ReactQuill theme="snow" value={description} onChange={setDescription} className="h-64 mb-12" />
                </div>

                <button type="submit" className="bg-primary hover:bg-indigo-700 text-white font-medium py-3 px-8 rounded-lg transition">
                    Post Job
                </button>
            </form>
        </div>
    );
};

export default PostJob;

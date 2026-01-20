import React, { useState, useContext } from 'react';
import { useAppContext } from '../context/AppContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { User, Lock, Mail, Upload } from 'lucide-react';

const RecruiterLogin = () => {
    const [state, setState] = useState('Login'); // Login, Signup
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);

    const { setCompanyToken, setCompany, backendUrl } = useAppContext();
    const navigate = useNavigate();

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        try {
            if (state === 'Signup') {
                const formData = new FormData();
                formData.append('name', name);
                formData.append('email', email);
                formData.append('password', password);
                if (image) formData.append('image', image);

                const { data } = await axios.post(`${backendUrl}/company/register`, formData);
                if (data.success) {
                    setCompany(data);
                    setCompanyToken(data.token);
                    localStorage.setItem('companyToken', data.token);
                    navigate('/recruiter/dashboard/manage-jobs');
                } else {
                    alert(data.message);
                }

            } else {
                const { data } = await axios.post(`${backendUrl}/company/login`, { email, password });
                if (data.success) {
                    setCompany(data);
                    setCompanyToken(data.token);
                    localStorage.setItem('companyToken', data.token);
                    navigate('/recruiter/dashboard/manage-jobs');
                } else {
                    alert(data.message);
                }
            }
        } catch (error) {
            alert(error.response?.data?.message || "Authentication failed");
        }
    };

    // Image handler
    const onImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center">
            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border border-gray-100">
                <h2 className="text-2xl font-bold text-center mb-2 text-gray-800">Recruiter {state}</h2>
                <p className="text-center text-gray-500 mb-6">Welcome back! Please sign in to continue</p>

                <form onSubmit={onSubmitHandler} className="space-y-4">
                    {state === 'Signup' && (
                        <div className="relative">
                            <User className="absolute top-3 left-3 w-5 h-5 text-gray-400" />
                            <input onChange={e => setName(e.target.value)} value={name} type="text" placeholder="Company Name" required className="w-full pl-10 pr-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition" />
                        </div>
                    )}

                    <div className="relative">
                        <Mail className="absolute top-3 left-3 w-5 h-5 text-gray-400" />
                        <input onChange={e => setEmail(e.target.value)} value={email} type="email" placeholder="Email Address" required className="w-full pl-10 pr-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition" />
                    </div>

                    <div className="relative">
                        <Lock className="absolute top-3 left-3 w-5 h-5 text-gray-400" />
                        <input onChange={e => setPassword(e.target.value)} value={password} type="password" placeholder="Password" required className="w-full pl-10 pr-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition" />
                    </div>

                    {state === 'Signup' && (
                        <div className="border border-dashed border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:bg-gray-50 transition relative">
                            <input type="file" onChange={onImageChange} id="companyLogo" hidden accept="image/*" />
                            <label htmlFor="companyLogo" className="cursor-pointer flex flex-col items-center">
                                {imagePreview ? <img src={imagePreview} className="w-16 h-16 object-contain mb-2" /> : <Upload className="w-8 h-8 text-gray-400 mb-2" />}
                                <span className="text-sm text-gray-500">Upload Company Logo</span>
                            </label>
                        </div>
                    )}

                    <button type="submit" className="w-full bg-primary hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition shadow-md">
                        {state === 'Login' ? 'Login' : 'Create Account'}
                    </button>

                    <div className="text-center text-sm text-gray-600 mt-4">
                        {state === 'Login' ? "Don't have an account? " : "Already have an account? "}
                        <span onClick={() => setState(state === 'Login' ? 'Signup' : 'Login')} className="text-primary font-medium cursor-pointer hover:underline">
                            {state === 'Login' ? 'Sign Up' : 'Login'}
                        </span>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default RecruiterLogin;

'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';

const AuthForm = () => {
    const [view, setView] = useState('login'); // 'login', 'register', 'forgot-email', 'forgot-otp'
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const [formData, setFormData] = useState({
        email: '',
        password: '',
        username: '',
        gameUid: '',
        otp: '',
        newPassword: '',
        confirmNewPassword: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: formData.email, password: formData.password }),
            });
            const data = await response.json();
            if (response.ok) {
                localStorage.setItem('userInfo', JSON.stringify(data));
                toast.success('Login Successful! Welcome back.');
                router.push(data.isAdmin ? '/admin' : '/tournaments');
            } else {
                toast.error(data.message || 'Login failed');
            }
        } catch (error) {
            toast.error('Network error during login');
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password,
                    username: formData.username,
                    gameUid: formData.gameUid
                }),
            });
            const data = await response.json();
            if (response.ok) {
                localStorage.setItem('userInfo', JSON.stringify(data));
                toast.success('Registration Successful!');
                router.push('/tournaments');
            } else {
                toast.error(data.message || 'Registration failed');
            }
        } catch (error) {
            toast.error('Network error during registration');
        } finally {
            setLoading(false);
        }
    };

    const handleSendOTP = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await fetch('/api/auth/forgotpassword', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: formData.email }),
            });
            const data = await response.json();
            if (response.ok) {
                toast.success('OTP sent! Check your email.');
                setView('forgot-otp');
            } else {
                toast.error(data.message || 'Failed to send OTP');
            }
        } catch (error) {
            toast.error('Network error requesting OTP');
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyAndReset = async (e) => {
        e.preventDefault();
        if (formData.newPassword !== formData.confirmNewPassword) {
            toast.error("Passwords do not match");
            return;
        }

        setLoading(true);
        try {
            const response = await fetch('/api/auth/resetpassword', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: formData.email,
                    otp: formData.otp,
                    password: formData.newPassword
                }),
            });
            const data = await response.json();
            if (response.ok) {
                localStorage.setItem('userInfo', JSON.stringify(data));
                toast.success('Password successfully reset!');
                router.push('/tournaments');
            } else {
                toast.error(data.message || 'Reset failed');
            }
        } catch (error) {
            toast.error('Network error during reset');
        } finally {
            setLoading(false);
        }
    };

    const renderInput = (name, type, placeholder, label) => (
        <div key={name}>
            <label className="block text-sm font-bold text-gray-400 mb-2 uppercase">{label}</label>
            <input
                type={type}
                name={name}
                value={formData[name]}
                onChange={handleChange}
                required
                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-neon-red focus:ring-1 focus:ring-neon-red outline-none transition-all"
                placeholder={placeholder}
            />
        </div>
    );

    return (
        <div className="min-h-screen pt-24 pb-20 px-4 flex items-center justify-center bg-deep-charcoal">
            <div className="max-w-md w-full glass-panel border border-white/10 rounded-2xl p-8 box-glow relative z-10">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-black text-white mb-2">
                        {view === 'login' && 'WELCOME BACK'}
                        {view === 'register' && 'JOIN THE SQUAD'}
                        {view === 'forgot-email' && 'FORGOT PASSWORD'}
                        {view === 'forgot-otp' && 'ENTER OTP'}
                    </h1>
                    <p className="text-gray-400 text-sm">
                        {view === 'login' && 'Login to access your dashboard'}
                        {view === 'register' && 'Register to compete in tournaments'}
                        {view === 'forgot-email' && 'Enter your email to receive an OTP'}
                        {view === 'forgot-otp' && 'Check your email for the code'}
                    </p>
                </div>

                <form className="space-y-6">
                    {view === 'login' && (
                        <>
                            {renderInput("email", "email", "Enter your email", "Email Address")}
                            {renderInput("password", "password", "Enter your password", "Password")}
                            <div className="flex justify-end">
                                <button type="button" onClick={() => setView('forgot-email')} className="text-xs text-neon-red hover:text-white transition-colors">
                                    Forgot Password?
                                </button>
                            </div>
                            <button onClick={handleLogin} disabled={loading} className="w-full bg-neon-red hover:bg-red-700 text-white font-bold py-4 rounded-lg text-lg transition-all duration-300 box-glow-hover">
                                {loading ? 'LOGGING IN...' : 'LOGIN'}
                            </button>
                            <div className="text-center mt-4">
                                <button type="button" onClick={() => setView('register')} className="text-gray-400 hover:text-white text-sm">
                                    Don't have an account? <span className="text-neon-red">Register</span>
                                </button>
                            </div>
                        </>
                    )}

                    {view === 'register' && (
                        <>
                            {renderInput("username", "text", "Enter username", "Username")}
                            {renderInput("gameUid", "text", "Enter Game UID", "Game UID (Free Fire)")}
                            {renderInput("email", "email", "Enter your email", "Email Address")}
                            {renderInput("password", "password", "Create a password", "Password")}
                            <button onClick={handleRegister} disabled={loading} className="w-full bg-neon-red hover:bg-red-700 text-white font-bold py-4 rounded-lg text-lg transition-all duration-300 box-glow-hover">
                                {loading ? 'REGISTERING...' : 'REGISTER'}
                            </button>
                            <div className="text-center mt-4">
                                <button type="button" onClick={() => setView('login')} className="text-gray-400 hover:text-white text-sm">
                                    Already have an account? <span className="text-neon-red">Login</span>
                                </button>
                            </div>
                        </>
                    )}

                    {view === 'forgot-email' && (
                        <>
                            {renderInput("email", "email", "Enter your email", "Email Address")}
                            <button onClick={handleSendOTP} disabled={loading} className="w-full bg-neon-red hover:bg-red-700 text-white font-bold py-4 rounded-lg text-lg transition-all duration-300 box-glow-hover">
                                {loading ? 'SENDING...' : 'SEND OTP'}
                            </button>
                            <div className="text-center mt-4">
                                <button type="button" onClick={() => setView('login')} className="text-gray-400 hover:text-white text-sm">
                                    Back to Login
                                </button>
                            </div>
                        </>
                    )}

                    {view === 'forgot-otp' && (
                        <>
                            {renderInput("otp", "text", "Enter 6-digit OTP", "OTP Code")}
                            {renderInput("newPassword", "password", "New Password", "New Password")}
                            {renderInput("confirmNewPassword", "password", "Confirm Password", "Confirm New Password")}
                            <button onClick={handleVerifyAndReset} disabled={loading} className="w-full bg-neon-red hover:bg-red-700 text-white font-bold py-4 rounded-lg text-lg transition-all duration-300 box-glow-hover">
                                {loading ? 'RESETTING...' : 'RESET & LOGIN'}
                            </button>
                            <div className="text-center mt-4">
                                <button type="button" onClick={() => setView('forgot-email')} className="text-gray-400 hover:text-white text-sm">
                                    Wrong email? <span className="text-neon-red">Go Back</span>
                                </button>
                            </div>
                        </>
                    )}
                </form>
            </div>
        </div>
    );
};

export default AuthForm;

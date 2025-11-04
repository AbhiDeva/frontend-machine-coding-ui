import React from 'react';
import { AnimatedBackground } from '../components/AnimatedBackground';
import { CodingPanel } from '../components/CodingPanel';
import { LoginForm } from './Login';
import { RegisterForm } from './Register';
import { ToggleViewButton } from '../components/ToggleViewButton';

export const AuthView = ({
    currentView,
    formData,
    handleInputChange,
    showPassword,
    setShowPassword,
    handleLogin,
    handleRegister,
    setCurrentView,
    resetForm
}) => (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-900 flex items-center justify-center p-4 relative overflow-hidden">
        <AnimatedBackground />
        <div className="relative z-10 w-full max-w-7xl">
            <div className="backdrop-blur-xl bg-gradient-to-br from-slate-800/40 to-blue-900/40 rounded-3xl shadow-2xl border-2 border-cyan-400/30 overflow-hidden shadow-cyan-500/20">
                <div className="grid md:grid-cols-2 gap-0 min-h-[700px]">
                    {/* LEFT COLUMN - FRONTEND MACHINE CODING */}
                    <CodingPanel />

                    {/* RIGHT COLUMN - SIGN UP/SIGN IN FORM */}
                    <div className="p-12 flex flex-col justify-center bg-gradient-to-br from-blue-900/20 to-transparent">
                        <div className="mb-8">
                            <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">
                                {currentView === 'login' ? 'Welcome Back' : 'Create Account'}
                            </h1>
                            <p className="text-gray-200">
                                {currentView === 'login'
                                    ? 'Sign in to access your coding dashboard'
                                    : 'Sign up to start your coding journey'}
                            </p>
                        </div>

                        {currentView === 'login' ? (
                            <LoginForm
                                formData={formData}
                                handleInputChange={handleInputChange}
                                showPassword={showPassword}
                                setShowPassword={setShowPassword}
                                handleLogin={handleLogin}
                            />
                        ) : (
                            <RegisterForm
                                formData={formData}
                                handleInputChange={handleInputChange}
                                showPassword={showPassword}
                                setShowPassword={setShowPassword}
                                handleRegister={handleRegister}
                            />
                        )}

                        <ToggleViewButton
                            currentView={currentView}
                            onClick={() => {
                                setCurrentView(currentView === 'login' ? 'register' : 'login');
                                resetForm();
                            }}
                        />
                    </div>
                </div>
            </div>
        </div>
    </div>
); 
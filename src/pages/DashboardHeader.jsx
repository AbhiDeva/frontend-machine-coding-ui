import React from 'react';
import { LayoutDashboard, LogOut } from 'lucide-react';

export const DashboardHeader = ({ username, handleLogout }) => (
    <div className="backdrop-blur-xl bg-gradient-to-r from-slate-800/60 to-blue-900/60 rounded-3xl shadow-2xl border-2 border-cyan-400/30 p-8 mb-8 shadow-cyan-500/20">
        <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
                <LayoutDashboard className="w-8 h-8 text-cyan-400" />
                <h1 className="text-3xl font-bold text-white drop-shadow-lg">Dashboard</h1>
            </div>
            <div className="flex items-center gap-4">
                <span className="text-gray-100">Welcome, {username}!</span>
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-xl transition-all backdrop-blur-sm shadow-lg shadow-cyan-500/30"
                >
                    <LogOut className="w-4 h-4" />
                    Logout
                </button>
            </div>
        </div>
    </div>
);
import React from 'react';
import { User } from 'lucide-react';

export const ActivityItem = ({ item }) => (
    <div className="backdrop-blur-sm bg-gradient-to-r from-slate-700/40 to-blue-900/40 rounded-xl p-4 border border-cyan-400/20 hover:border-cyan-400/40 transition-all">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/50">
                    <User className="w-6 h-6 text-white" />
                </div>
                <div>
                    <p className="text-white font-semibold">User Activity {item}</p>
                    <p className="text-gray-300 text-sm">Action performed {item} hours ago</p>
                </div>
            </div>
            <div className="text-gray-400 text-sm">
                {new Date().toLocaleDateString()}
            </div>
        </div>
    </div>
);
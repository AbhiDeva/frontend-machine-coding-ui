import React from "react";
import { Icon } from "lucide-react";

export const MetricCard = ({ icon: Icon, title, value, subtitle }) => (
    <div className="backdrop-blur-xl bg-gradient-to-br from-slate-800/60 to-blue-900/60 rounded-2xl shadow-xl border-2 border-cyan-400/30 p-6 shadow-cyan-500/20">
        <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-100 text-lg font-semibold">{title}</h3>
            <Icon className="w-8 h-8 text-cyan-400" />
        </div>
        <p className="text-4xl font-bold text-white mb-2 drop-shadow-lg">{value}</p>
        <p className="text-gray-300 text-sm">{subtitle}</p>
    </div>
);
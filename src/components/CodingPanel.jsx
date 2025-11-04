import React from "react";
import { Code, Zap, Cpu, LayoutDashboard } from "lucide-react";
import { CodeFeatureCard } from "./CodeFeatureCard";

export const CodingPanel = () => (
    <div className="bg-gradient-to-br from-slate-900/80 to-blue-900/80 backdrop-blur-sm p-12 flex flex-col justify-center border-r border-cyan-400/30">
        <div className="mb-8">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-cyan-500/50">
                    <Code className="w-9 h-9 text-white" />
                </div>
                <div>
                    <h2 className="text-3xl font-bold text-white drop-shadow-lg">Frontend</h2>
                    <h2 className="text-3xl font-bold text-cyan-400 drop-shadow-lg">Machine Coding</h2>
                </div>
            </div>

            <p className="text-gray-100 text-lg leading-relaxed mb-8">
                Master the art of building beautiful, responsive, and interactive user interfaces with modern web technologies.
            </p>
        </div>
    </div>
);
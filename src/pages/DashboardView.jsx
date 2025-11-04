import React from 'react';
import { AnimatedBackground } from '../components/AnimatedBackground';
import { DashboardHeader } from './DashboardHeader';
import { MetricCard } from '../components/MetricCard';
import { ActivityItem } from '../components/AcitivityItem';
import { Users, TrendingUp, Activity } from 'lucide-react';


export const DashboardView = ({ user, handleLogout }) => (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-900 relative overflow-hidden">
        <AnimatedBackground />
        <div className="relative z-10 min-h-screen p-8">
            <div className="max-w-7xl mx-auto">
                <DashboardHeader username={user.username} handleLogout={handleLogout} />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <MetricCard
                        icon={Users}
                        title="Total Users"
                        value="2,847"
                        subtitle="+12% from last month"
                    />
                    <MetricCard
                        icon={TrendingUp}
                        title="Growth"
                        value="+24.5%"
                        subtitle="Compared to last week"
                    />
                    <MetricCard
                        icon={Activity}
                        title="Active Now"
                        value="1,432"
                        subtitle="Users online"
                    />
                </div>

                <div className="backdrop-blur-xl bg-slate-800/40 rounded-2xl shadow-xl border-2 border-cyan-400/30 p-8 shadow-cyan-500/20">
                    <h2 className="text-2xl font-bold text-white mb-6">Recent Activity</h2>
                    <div className="space-y-4">
                        {[1, 2, 3, 4].map((item) => (
                            <ActivityItem key={item} item={item} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
);
import React from "react";

export const ToggleViewButton =({currentView, onClick}) => (
    <div className="mt-6 text-center">
    <button className="text-white/90 hover:text-white transition-colors"
    onClick={onClick}>
    {currentView === 'login' ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
    </button>
    </div>
);
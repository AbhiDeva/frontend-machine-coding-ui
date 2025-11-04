import React from "react";

export const SubmitButton =({onClick, children}) => (
    <button 
    className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white 
    rounded-xl font-semibold hover:from-cyan-400 hover:to-blue-500 transition-all shadow-lg
    shadow-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/60 
    transform hover:-translate-y-0.5"
    onClick={onClick}
    >
    {children}
    </button>
);

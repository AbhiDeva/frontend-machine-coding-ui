import React from "react";
import {Eye, EyeOff, Lock} from "lucide-react";

export const PasswordField = ({label, name, value, onChange, placeholder, showPassword, togglePassword}) => (
    <div>
        <label className="block text-white/90 text-sm font-semibold mb-2">{label}</label>
        <div className="relative">
            <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60 w-5 h-5" />
            <input type={showPassword ? 'text' : 'password'} 
             name={name}
             value={value}
             onChange={onChange}
             className="w-full pl-12 pr-12 py-3 bg-white/20 backdrop-blur-sm 
             border border-white/30 rounded-xl text-white placeholder-white/50 
             focus:outline-none focus:ring-white/50 transition-all"
             placeholder={placeholder}
            /> 
            <button type="button"
             onClick={togglePassword}
             className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white transition-colors"
            > 
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
        </div>
    </div>
);
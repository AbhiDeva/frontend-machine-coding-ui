 import React from "react";
 import { Icon } from "lucide-react";

 export const InputField = ({label,type, name, value, onChange, placeholder, icon:Icon}) => (
    <div>
        <label className="block text-white/90 text-sm font-semibold mb-2">
        {label} </label>
        <div className="relative">
            <Icon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60 w-5 h-5" />
            <input type={type} value={value} name={name}
             onChange={onChange} 
             className="w-full pl-12 pr-4 py-4 bg-white/20 backdrop-blur-sm border border-white/30 
             rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 
             focus:ring-white/50.transition-all"
             placeholder={placeholder}
             />
        </div>
    </div>
 );
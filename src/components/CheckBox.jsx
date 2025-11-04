import React from 'react';

export const PrivacyCheckbox = ({checked, onChange}) => (
  <div className="flex items-start gap-3">
    <input type="checkbox" 
    name="agreeToprivacy" 
    checked={checked}
    onChange={onChange}
    className="mt-1 w-5 h-5 rounded border-white/30 bg-white/20 cursor-pointer"
     />
     <label className="text-white/80 text-sm">
     I agree to the Privacy and Terms of Service 
     </label>
  </div>
);


import React from 'react';
import { Icon } from 'lucide-react';

// export const CodeFeatureCard = ({ icon: Icon, title, description }) => (
//   <div className="backdrop-blur-sm bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-2xl p-6 border-2 border-cyan-400/30 hover:border-cyan-400/60 transition-all hover:shadow-lg hover:shadow-cyan-500/30">
//     <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-cyan-500/50">
//       <Icon className="w-7 h-7 text-white" />
//       <div>
//          <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
//         <p className="text-gray-200 text-sm leading-relaxed">{description}</p>
//       </div>
//     </div>
   
//   </div>
// );

export const CodeFeatureCard = ({ icon: Icon, title, description }) => (
  <div className="backdrop-blur-sm bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-2xl p-6 border-2 border-cyan-400/30 hover:border-cyan-400/60 transition-all hover:shadow-lg hover:shadow-cyan-500/30 flex items-center gap-5">
    {/* Icon Section */}
    <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/50 flex-shrink-0">
      <Icon className="w-7 h-7 text-white" />
    </div>

    {/* Text Section */}
    <div className="flex flex-col">
      <h3 className="text-xl font-bold text-white mb-1">{title}</h3>
      <p className="text-gray-200 text-sm leading-relaxed">{description}</p>
    </div>
  </div>
);
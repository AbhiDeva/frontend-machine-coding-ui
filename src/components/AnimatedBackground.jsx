import React from "react";

// export const AnimatedBackground = () => (
//     <div className="absolute inset-0 overflow-hidden">
//         <div className="absolute w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
//         <div className="absolute w-96 h-96 bg-blue-600/20 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse"
//          style={{ animationDelay : '1s' }} > </div>
//             <div className="absolute w-64 h-64 bg-teal-400/20 rounded-full blur-3xl top-1/2 left-1/2 transform -translate-y-1/2 animate-pulse">
//              style={{ animationDelay : '2s' }}
//             </div>
//     </div>
// );

export const AnimatedBackground = () => (
  <div className="absolute inset-0 overflow-hidden">
    {/* First Circle */}
    <div className="absolute w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>

    {/* Second Circle */}
    <div
      className="absolute w-96 h-96 bg-blue-600/20 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse"
      style={{ animationDelay: '1s' }}
    ></div>

    {/* Third Circle */}
    <div
      className="absolute w-64 h-64 bg-teal-400/20 rounded-full blur-3xl top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse"
      style={{ animationDelay: '2s' }}
    ></div>
  </div>
);



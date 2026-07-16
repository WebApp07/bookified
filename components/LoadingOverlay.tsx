import React from 'react';

const LoadingOverlay = () => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm transition-all duration-300">
      <div className="flex flex-col items-center space-y-6">
        {/* Animated Book Icon */}
        <div className="relative h-24 w-24">
            <div className="absolute inset-0 rounded-full border-4 border-[#212a3b]/20"></div>
            <div className="absolute inset-0 animate-spin rounded-full border-4 border-t-[#212a3b]"></div>
            <div className="absolute inset-0 flex items-center justify-center">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#212a3b"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="animate-pulse"
                >
                    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                </svg>
            </div>
        </div>

        {/* Loading Text */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white tracking-tight">Synthesizing Your Book</h2>
          <p className="mt-2 text-[#f8f4e9]/80 font-medium">Extracting wisdom and preparing assistant...</p>
        </div>

        {/* Progress Bar (Indeterminate) */}
        <div className="w-64 h-1.5 bg-white/20 rounded-full overflow-hidden">
          <div className="w-1/2 h-full bg-[#212a3b] rounded-full animate-[loading_1.5s_infinite_ease-in-out]"></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingOverlay;

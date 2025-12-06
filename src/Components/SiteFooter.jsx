import React from 'react';

const SiteFooter = () => {
  return (
    <footer className="relative overflow-hidden">
      {/* Cosmic background effect */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-48 h-48 bg-purple-900 rounded-full mix-blend-soft-light filter blur-[80px] opacity-20"></div>
        <div className="absolute bottom-0 right-1/3 w-32 h-32 bg-blue-900 rounded-full mix-blend-soft-light filter blur-[60px] opacity-15"></div>
        <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-indigo-900 rounded-full mix-blend-soft-light filter blur-[40px] opacity-20"></div>
      </div>
      
      {/* Main footer content */}
      <div className="relative z-10 py-4 px-4 border-t border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
            <div className="flex items-center">
              <div className="w-5 h-5 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 mr-2"></div>
              <span className="text-xs text-gray-500">© {new Date().getFullYear()} CodeWeb</span>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="flex items-center text-xs text-gray-600">
                <svg className="w-4 h-4 mr-1 text-purple-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                </svg>
                <span>Pushing the boundaries of code</span>
              </div>
              <div className="text-[10px] text-gray-600 mt-1 tracking-wider">
                BUILDING THE FUTURE • ONE LINE AT A TIME
              </div>
            </div>
            
            <div className="flex space-x-4">
              <a href="#" className="text-gray-500 hover:text-blue-400 transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
      
      {/* Cosmic trail */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-500/30 to-transparent"></div>
    </footer>
  );
};

export default SiteFooter;
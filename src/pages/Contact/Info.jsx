import React, { useState } from 'react';
import { IoIosMail, IoIosAlert, IoIosRocket, IoIosStar, IoIosCheckmarkCircle } from 'react-icons/io';

const Info = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isPremiumHovered, setIsPremiumHovered] = useState(false);

  return (
    <div className="relative w-full max-w-md mx-auto h-full p-6 rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-[#1a1f36] via-[#232a47] to-[#15182b] border border-indigo-500/30">
      {/* Decorative elements */}
      <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-gradient-to-r from-indigo-600/20 to-purple-600/20 blur-xl"></div>
      <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-gradient-to-r from-purple-600/20 to-indigo-600/20 blur-xl"></div>

      {/* Glowing effect */}
      <div className={`absolute inset-0 rounded-3xl transition-all duration-500 ${isHovered ? 'bg-gradient-to-br from-indigo-500/10 to-purple-500/10' : ''
        }`}></div>

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center mb-6">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-2 rounded-xl">
            <IoIosMail className="text-2xl text-white" />
          </div>
          <div className="ml-4">
            <h3 className="text-2xl font-bold text-white">Contact Information</h3>
            <p className="text-indigo-300 font-medium">Typically replies within 24–48 hours</p>
          </div>
        </div>

        {/* Email Info */}
        <div
          className="flex items-start p-4 rounded-2xl bg-gradient-to-r from-gray-800/70 to-gray-900/70 border border-gray-700/50 mb-6 group transition-all duration-300 hover:border-indigo-500/50 hover:shadow-[0_0_20px_rgba(99,102,241,0.2)]"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="p-3 mr-4 rounded-xl bg-indigo-500/10 group-hover:bg-indigo-500/20 transition-all duration-300">
            <IoIosMail className="text-2xl text-indigo-400 group-hover:text-indigo-300 transition-colors" />
          </div>
          <div>
            <h4 className="text-gray-400 text-sm font-medium mb-1">📧 Email Address</h4>
            <a
              href="mailto:codeweb@email.com"
              className="text-lg font-semibold text-white hover:text-indigo-300 transition-colors flex items-center"
            >
              codeweb@email.com
              <span className="ml-2 text-xs px-2 py-1 bg-indigo-500/20 rounded-full text-indigo-300">Click to Email</span>
            </a>
          </div>
        </div>

        {/* Notice Section */}
        <div className="relative bg-gradient-to-r from-amber-900/30 via-amber-800/30 to-amber-900/30 border border-amber-700/30 rounded-2xl p-5 mb-6 overflow-hidden">
          {/* Decorative shine */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-400/50 to-transparent"></div>

          <div className="flex items-start">
            <div className="p-2 mr-3 rounded-lg bg-amber-500/10 flex-shrink-0">
              <IoIosAlert className="text-xl text-amber-400" />
            </div>
            <div>
              <h4 className="text-amber-200 font-semibold mb-2 flex items-center">
                <span className="mr-2">📢</span> Important Notice
              </h4>
              <p className="text-amber-100/80 text-sm">
                For premium code templates and priority support, upgrade to our premium plan.
              </p>
            </div>
          </div>
        </div>

        {/* Premium Features */}
        <div className="mb-6">
          <h4 className="text-gray-300 font-semibold mb-3 flex items-center">
            <IoIosStar className="text-yellow-400 mr-2" /> Premium Features
          </h4>
          <div className="grid grid-cols-2 gap-2">
            <div className="flex items-center text-sm bg-gray-800/50 rounded-lg p-2 border border-gray-700/50">
              <IoIosCheckmarkCircle className="text-emerald-400 mr-2" />
              <span className="text-gray-300">Priority Support</span>
            </div>
            <div className="flex items-center text-sm bg-gray-800/50 rounded-lg p-2 border border-gray-700/50">
              <IoIosCheckmarkCircle className="text-emerald-400 mr-2" />
              <span className="text-gray-300">Exclusive Templates</span>
            </div>
            <div className="flex items-center text-sm bg-gray-800/50 rounded-lg p-2 border border-gray-700/50">
              <IoIosCheckmarkCircle className="text-emerald-400 mr-2" />
              <span className="text-gray-300">Regular Updates</span>
            </div>
            <div className="flex items-center text-sm bg-gray-800/50 rounded-lg p-2 border border-gray-700/50">
              <IoIosCheckmarkCircle className="text-emerald-400 mr-2" />
              <span className="text-gray-300">24/7 Availability</span>
            </div>
          </div>
        </div>

        {/* Premium CTA */}
        <div
          className="relative bg-gradient-to-r from-indigo-600/20 via-purple-600/20 to-indigo-600/20 border border-indigo-500/30 rounded-2xl p-5 group transition-all hover:border-indigo-500/60 hover:shadow-[0_0_25px_rgba(129,140,248,0.4)] overflow-hidden"
          onMouseEnter={() => setIsPremiumHovered(true)}
          onMouseLeave={() => setIsPremiumHovered(false)}
        >
          {/* Animated shine effect */}
          <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-300 to-transparent transition-transform duration-1000 ${isPremiumHovered ? 'translate-y-64' : '-translate-y-10'
            }`}></div>

          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-gray-100 font-bold mb-1 flex items-center">
                <IoIosRocket className="mr-2 text-purple-300 group-hover:text-purple-200 transition-colors animate-pulse" />
                <span className="bg-gradient-to-r from-purple-300 to-indigo-300 bg-clip-text text-transparent">
                  Get Premium Code
                </span>
              </h4>
              <p className="text-gray-400 text-sm max-w-[200px]">
                Access exclusive templates and priority support
              </p>
            </div>
            <button className="px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium hover:from-indigo-500 hover:to-purple-500 transition-all transform group-hover:-translate-y-0.5 shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 flex items-center">
              <span>Upgrade</span>
              <span className="ml-1 text-xs bg-white/20 rounded-full px-2 py-0.5">$9.99/mo</span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-gray-800/50">
          <p className="text-center text-gray-500 text-sm">
            Need help? Contact us anytime at support@codeweb.com
          </p>
        </div>
      </div>
    </div>
  );
};

export default Info;
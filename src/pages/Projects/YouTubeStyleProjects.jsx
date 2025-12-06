import React, { useState } from 'react';
import { categories, videoData } from '../../data/videoData';

const YouTubeStyleProjects = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [copiedLink, setCopiedLink] = useState(null);

  const allVideos = Object.values(videoData).flat();
  const filteredVideos = activeCategory === 'all' ? allVideos : videoData[activeCategory] || [];

  // Open YouTube link in new tab
  const openYouTubeLink = (video) => {
    window.open(video.youtubeLink, '_blank');
  };

  // Download file helper function
  const downloadFile = (url, filename) => {
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename || 'download';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <div className="px-4 sm:px-6 py-10 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">
          Project Gallery
        </h2>
        <p className="text-gray-400 mt-2 max-w-2xl mx-auto text-sm sm:text-base">
          Browse through our curated collection of projects with step-by-step video tutorials
        </p>
      </div>

      {/* Category Buttons */}
      <div className="flex flex-wrap gap-2 mb-8 justify-center">
        {categories.map((category) => (
          <button
            key={category.value}
            onClick={() => setActiveCategory(category.value)}
            className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
              activeCategory === category.value
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                : 'bg-[#1e293b] text-gray-300 hover:bg-[#2d3748]'
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Filtered Videos */}
      <div className="space-y-1">
        {filteredVideos.map((video) => (
          <div 
            key={video.id} 
            className="bg-gradient-to-br from-[#0f172a] to-[#1e293b] border border-gray-800 rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4">
              {/* Video Thumbnail */}
              <div 
                className="relative cursor-pointer group md:col-span-1"
                onClick={() => openYouTubeLink(video)}
              >
                <div className="bg-gray-800 border border-gray-700 rounded-lg w-full aspect-video flex items-center justify-center">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg"></div>
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 w-12 h-12 rounded-full flex items-center justify-center z-10 relative">
                      <svg 
                        className="w-6 h-6 text-white" 
                        fill="currentColor" 
                        viewBox="0 0 20 20"
                      >
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-white text-xs font-medium">Watch on YouTube</span>
                </div>
                <div className="absolute top-2 left-2 bg-red-600 text-white text-[10px] px-1.5 py-0.5 rounded flex items-center">
                  <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
                  </svg>
                  YouTube
                </div>
              </div>
              
              {/* Video Details */}
              <div className="md:col-span-3 p-2">
                <h3 className="text-lg font-bold text-gray-200 mb-1.5">{video.title}</h3>
                
                <div className="flex items-center mb-2.5">
                  <div className="flex items-center mr-4">
                    <svg className="w-4 h-4 text-blue-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-xs text-gray-400">1.2K views</span>
                  </div>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 text-green-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                    </svg>
                    <span className="text-xs text-gray-400">Completed</span>
                  </div>
                </div>
                
                <p className="text-gray-400 text-xs mb-3.5">
                  {video.description || "Learn how to build this project step-by-step with our detailed video tutorial."}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {video.tags?.map((tag, index) => (
                    <span 
                      key={index} 
                      className="px-2 py-0.5 text-[10px] bg-blue-900/30 text-blue-300 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                {/* Action Buttons - Smaller and with direct download functionality */}
                <div className="grid grid-cols-3 gap-2">
                  {/* Source Code Download Button */}
                  <button
                    onClick={() => downloadFile(video.codeLink, `${video.title}-source-code.zip`)}
                    className="px-2 py-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg text-white text-xs font-medium hover:from-blue-700 hover:to-indigo-700 transition-all flex items-center justify-center"
                  >
                    <svg className="w-3.5 h-3.5 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                    <span>Code</span>
                  </button>
                  
                  {/* Assets Download Button */}
                  <button
                    onClick={() => downloadFile(video.assetsLink, `${video.title}-assets.zip`)}
                    className="px-2 py-1.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg text-white text-xs font-medium hover:from-purple-700 hover:to-pink-700 transition-all flex items-center justify-center"
                  >
                    <svg className="w-3.5 h-3.5 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                    </svg>
                    <span>Assets</span>
                  </button>
                  
                  {/* Website Button (formerly Live Demo) */}
                  <a 
                    href={video.liveDemo} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="px-2 py-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-lg text-white text-xs font-medium hover:from-emerald-700 hover:to-teal-700 transition-all flex items-center justify-center"
                  >
                    <svg className="w-3.5 h-3.5 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
                    </svg>
                    <span>Website</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No Videos */}
      {filteredVideos.length === 0 && (
        <div className="text-center py-12">
          <div className="inline-block p-3 bg-gray-800 rounded-full mb-3">
            <svg className="w-10 h-10 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-300">No projects found</h3>
          <p className="text-gray-500 mt-1 text-sm">Try selecting a different category</p>
        </div>
      )}
    </div>
  );
};

export default YouTubeStyleProjects;
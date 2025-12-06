// 📁 src/components/AllVideos.jsx

import React from 'react';
import { videoData } from '../data/videoData';

const AllVideos = () => {
  // Combine all videos from all categories into one flat array
  const allVideos = Object.values(videoData).flat();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      {allVideos.map((video) => (
        <div key={video.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
          <video src={video.video} controls className="w-full h-52 object-cover" />
          <div className="p-4">
            <h2 className="text-lg font-semibold mb-2">{video.title}</h2>
            <div className="flex justify-between">
              <a
                href={video.codeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:underline"
              >
                Code
              </a>
              <a
                href={video.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-500 hover:underline"
              >
                Live Demo
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AllVideos;

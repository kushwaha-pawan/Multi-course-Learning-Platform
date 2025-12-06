// 📁 src/Components/VideoCard.jsx
import React from "react";

const VideoCard = ({ video }) => {
  return (
    <div className="border p-4 rounded shadow bg-white dark:bg-gray-800">
      <video
        src={video.video}
        controls
        className="w-full h-56 object-cover rounded"
      />
      <h2 className="mt-2 text-lg font-semibold">{video.title}</h2>
      <div className="flex gap-4 mt-2 text-sm">
        <a href={video.codeLink} target="_blank" className="text-blue-500">Code</a>
        <a href={video.liveDemo} target="_blank" className="text-green-500">Live</a>
      </div>
    </div>
  );
};

export default VideoCard;

// 📁 src/YouTube/HtmlCssJs.jsx
import React from 'react';
import { videoData } from '../data/videoData';

const HtmlCssJs = () => {
  const videos = videoData['html-css-js'] || [];

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {videos.map(({ id, title, video, codeLink, liveDemo }) => (
        <div key={id} className="bg-white shadow rounded p-4">
          <video controls src={video} className="w-full h-48 object-cover rounded" />
          <h3 className="mt-3 text-lg font-semibold">{title}</h3>
          <div className="mt-2 flex gap-3">
            <a href={codeLink} className="text-blue-500 underline" target="_blank">Code</a>
            <a href={liveDemo} className="text-green-500 underline" target="_blank">Live</a>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HtmlCssJs;
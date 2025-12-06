import React, { useState } from 'react';

const CodePlayground = () => {
  const [html, setHtml] = useState('<h1>Hello World</h1>');
  const [css, setCss] = useState('h1 { color: lime; }');
  const [js, setJs] = useState('console.log("Hello from JS")');

  const srcDoc = `
    <html>
      <head>
        <style>${css}</style>
      </head>
      <body>
        ${html}
        <script>${js}<\/script>
      </body>
    </html>
  `;

  return (
    <div className="relative min-h-screen bg-black text-white">
      {/* 🎥 Background Video */}
      <video 
        className="absolute inset-0 w-full h-full object-cover z-0" 
        autoPlay 
        muted 
        loop 
        playsInline
      >
        <source src="public/videos/code.mp4" type="video/mp4" />
      </video>

      {/* 🔲 Overlay to darken */}
      <div className="absolute inset-0 bg-black bg-opacity-80 z-10"></div>

      {/* 💻 Code Playground UI */}
      <div className="relative z-20 flex flex-col lg:flex-row h-screen px-4 py-6 gap-4">
        {/* Left: Code Editor */}
        <div className="w-full lg:w-1/2 flex flex-col gap-3">
          <textarea
            className="bg-black/70 border border-green-500 text-green-300 p-3 rounded resize-none h-1/3"
            value={html}
            onChange={(e) => setHtml(e.target.value)}
            placeholder="Write HTML"
          />
          <textarea
            className="bg-black/70 border border-blue-500 text-blue-300 p-3 rounded resize-none h-1/3"
            value={css}
            onChange={(e) => setCss(e.target.value)}
            placeholder="Write CSS"
          />
          <textarea
            className="bg-black/70 border border-yellow-500 text-yellow-300 p-3 rounded resize-none h-1/3"
            value={js}
            onChange={(e) => setJs(e.target.value)}
            placeholder="Write JavaScript"
          />
        </div>

        {/* Right: Live Preview */}
        <div className="w-full lg:w-1/2 h-full">
          <iframe
            srcDoc={srcDoc}
            title="Live Output"
            sandbox="allow-scripts"
            frameBorder="0"
            className="w-full h-full bg-black border border-green-700 rounded"
          />
        </div>
      </div>
    </div>
  );
};

export default CodePlayground;

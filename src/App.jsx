// App.js (updated)
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Home from './pages/Home/Home';
import YouTube from './pages/YouTube/YouTube';
import Projects from './pages/Projects/Projects';
import Contact from './pages/Contact/Contact';
import SiteFooter from './Components/SiteFooter';


import HtmlCss from "./YouTubeAll/HtmlCss";
import HtmlCssJs from "./YouTubeAll/HtmlCssJs";
import ReactVideos from "./YouTubeAll/React";
import ReactTailwind from "./YouTubeAll/ReactTailwind";
import Next from "./YouTubeAll/Next";

const App = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/youtube" element={<YouTube />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />

                    <Route path="/html-css" element={<HtmlCss />} />
        <Route path="/html-css-js" element={<HtmlCssJs />} />
        <Route path="/react" element={<ReactVideos />} />
        <Route path="/react-tailwind" element={<ReactTailwind />} />
        <Route path="/nextjs" element={<Next />} />
          </Routes>
        </main>
        <SiteFooter />
      </div>
    </Router>
  );
};

export default App;
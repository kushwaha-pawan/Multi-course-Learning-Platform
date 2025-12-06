// Contact.jsx
import React from 'react';
import Email from "./Email";
import Content from './Content';
import Info from "./Info"
import What from "./What"
const Contact = () => {
  return (
    <div className="">
      <section id="contact" className="min-h-screen flex items-center bg-gray-900 pt-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto w-full">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              Get In <span className="text-indigo-400">Touch</span>
            </h2>
            <div className="w-24 h-1 bg-indigo-500 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <div className="h-full">
              <Content />
            </div>

            <div className="h-full">
              <Email />
            </div>
          </div>
        </div>

      </section>

      <section id="contact" className="min-h-screen flex items-center bg-gray-900 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto w-full">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <div className="h-full">
              <Info />
            </div>

            <div className="h-full">
              <What />
            </div>
          </div>
        </div>

      </section>

    </div>
  );
};

export default Contact;
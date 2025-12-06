import React, { useState } from 'react';
import { IoIosArrowRoundUp } from 'react-icons/io';
import bgVideo from '/videos/code.mp4';
import Effects from '/videos/Effects.mp4';

const Email = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });

      setTimeout(() => setIsSubmitted(false), 3000);
    }, 1500);
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center ">
      <form
        onSubmit={handleSubmit}
        className="relative w-full max-w-sm p-8 rounded-3xl overflow-hidden shadow-[0_3px_10px_rgb(0,0,0,0.2)]"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-2 rounded-2xl"
        >
          <source src={bgVideo} type="video/mp4" />
        </video>

        <div className="relative z-10">
          <h2 className="text-2xl text-white font-bold mb-6 text-center">Send a Message</h2>

          <div className="mb-5">
            <label htmlFor="name" className="text-white text-sm mb-2 block">Your Name</label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-transparent text-white shadow-[0px_2px_3px_-1px_rgba(255,_255,_255,_0.1)]
               rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition placeholder-gray-600"
              placeholder="John Doe"
            />
          </div>

          <div className="mb-5">
            <label htmlFor="email" className="text-white text-sm mb-2 block">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-transparent text-white shadow-[0px_2px_3px_-1px_rgba(255,_255,_255,_0.1)]
               rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition placeholder-gray-600"
              placeholder="john@example.com"
            />
          </div>

          <div className="mb-6">
            <label htmlFor="message" className="text-white text-sm mb-2 block">Your Message</label>
            <textarea
              id="message"
              name="message"
              required
              value={formData.message}
              onChange={handleChange}
              rows="4"
              className="w-full bg-transparent px-4 py-3 text-white shadow-[0px_2px_3px_-1px_rgba(255,_255,_255,_0.1)]
               rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition resize-none placeholder-gray-600"
              placeholder="Type your message here..."
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="relative  flex items-center justify-center w-full 
                       py-3 rounded-lg text-white font-semibold overflow-hidden transition-all duration-300 ease-in-out disabled:opacity-60"
          >
            {/* Button video effect */}
            <video
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover z-0 "
            >
              <source src={Effects} type="video/mp4" />
            </video>

            <span className="relative z-10 flex items-center">
              {isSubmitting ? (
                <>
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
                  Sending...
                </>
              ) : (
                <>
                  Send Message <IoIosArrowRoundUp className="text-2xl ml-2" />
                </>
              )}
            </span>
          </button>

          {isSubmitted && (
            <div className="mt-4 p-3 border border-green-500 rounded-lg text-center animate-fade-in">
              <p className="text-green-400 text-sm font-medium">
                ✅ Message sent successfully!
              </p>
            </div>
          )}
        </div>
      </form>
    </div>
  );
};

export default Email;

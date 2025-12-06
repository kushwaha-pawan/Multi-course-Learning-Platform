// src/components/TimelineSection.jsx
import React from 'react';
import {
  FaCheck,
  FaReact,
  FaDatabase,
  FaProjectDiagram,
} from 'react-icons/fa';

const colorMap = {
  blue: {
    bg: 'bg-blue-500',
    bgLight: 'bg-blue-100',
    bgDark: 'bg-blue-900/50',
    text: 'text-blue-600',
    textDark: 'text-blue-300',
  },
  purple: {
    bg: 'bg-purple-500',
    bgLight: 'bg-purple-100',
    bgDark: 'bg-purple-900/50',
    text: 'text-purple-600',
    textDark: 'text-purple-300',
  },
  pink: {
    bg: 'bg-pink-500',
    bgLight: 'bg-pink-100',
    bgDark: 'bg-pink-900/50',
    text: 'text-pink-600',
    textDark: 'text-pink-300',
  },
  teal: {
    bg: 'bg-teal-500',
    bgLight: 'bg-teal-100',
    bgDark: 'bg-teal-900/50',
    text: 'text-teal-600',
    textDark: 'text-teal-300',
  },
};

const stages = [
  {
    label: 'Foundation',
    color: 'blue',
    desc: 'HTML, CSS, JavaScript basics',
    milestone: 'Basics Mastered',
    milestoneDesc: 'Core web technologies',
    icon: <FaCheck className="w-6 h-6" />,
  },
  {
    label: 'Frontend',
    color: 'purple',
    desc: 'React, UI Frameworks, Responsive Design',
    milestone: 'Frontend Skills',
    milestoneDesc: 'Modern frameworks & UI',
    icon: <FaReact className="w-6 h-6" />,
  },
  {
    label: 'Backend',
    color: 'pink',
    desc: 'Node.js, Databases, API Design',
    milestone: 'Backend Knowledge',
    milestoneDesc: 'Servers, databases & APIs',
    icon: <FaDatabase className="w-6 h-6" />,
  },
  {
    label: 'Full-Stack',
    color: 'teal',
    desc: 'Full projects, Deployment, CI/CD',
    milestone: 'Full-Stack Pro',
    milestoneDesc: 'End-to-end development',
    icon: <FaProjectDiagram className="w-6 h-6" />,
  },
];

const TimelineSection = () => {
  return (
    <section className="py-20 px-4 sm:px-6 ">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-extrabold text-center text-gray-900 dark:text-white mb-14">
          Your Learning Journey
        </h2>

        {/* Timeline Line */}
        <div className="relative">
          {/* Horizontal Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full transform -translate-y-1/2 z-0" />

          {/* Vertical Line (Mobile) */}
          <div className="md:hidden absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 transform -translate-x-1/2 z-0" />

          {/* Timeline Points */}
          <div className="relative flex flex-col md:flex-row md:justify-between items-center z-10 gap-12 md:gap-0">
            {stages.map((stage, idx) => {
              const colors = colorMap[stage.color];
              return (
                <div key={idx} className="group relative flex flex-col items-center text-center">
                  {/* Pulse Background */}
                  <div
                    className={`absolute -inset-1 blur rounded-full opacity-0 group-hover:opacity-100 transition duration-300 ${colors.bg}`}
                  ></div>

                  {/* Dot */}
                  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white dark:bg-gray-800 border-4 border-white dark:border-gray-800 shadow-md z-10">
                    <div
                      className={`w-6 h-6 rounded-full ${colors.bg} group-hover:scale-110 transition duration-300`}
                    ></div>
                  </div>

                  {/* Label */}
                  <span className="mt-3 text-sm font-semibold text-gray-800 dark:text-gray-200">
                    {stage.label}
                  </span>

                  {/* Tooltip */}
                  <div className="absolute top-16 text-center opacity-0 group-hover:opacity-100 transition duration-300">
                    <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-300 dark:border-gray-700">
                      <p className="text-xs text-gray-600 dark:text-gray-300">{stage.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Milestones */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stages.map((stage, idx) => {
            const colors = colorMap[stage.color];
            return (
              <div
                key={idx}
                className="p-6 text-center  dark:bg-gray-800 rounded-xl shadow hover:shadow-lg transition"
              >
                <div
                  className={`w-14 h-14 mx-auto flex items-center justify-center rounded-full ${colors.bgLight} dark:${colors.bgDark} ${colors.text} dark:${colors.textDark} mb-4`}
                >
                  {stage.icon}
                </div>
                <h4 className="text-lg font-bold text-gray-800 dark:text-gray-100">
                  {stage.milestone}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {stage.milestoneDesc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;

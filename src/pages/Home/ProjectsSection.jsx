import React from 'react';

const projects = [
  { 
    title: 'HTML & CSS', 
    color: 'from-blue-400 to-blue-600', 
    count: 6,
    description: 'Semantic HTML, CSS Flexbox/Grid'
  },
  { 
    title: 'JavaScript', 
    color: 'from-blue-500 to-blue-700', 
    count: 10,
    description: 'ES6+, DOM Manipulation, Async JS'
  },
  { 
    title: 'Responsive Design', 
    color: 'from-cyan-400 to-cyan-600', 
    count: 10,
    description: 'Media Queries, Mobile-First Layouts'
  },
  { 
    title: 'React Core', 
    color: 'from-indigo-400 to-indigo-600', 
    count: 15,
    description: 'Components, Props, State, Hooks'
  },
  { 
    title: 'Tailwind CSS', 
    color: 'from-violet-400 to-violet-600', 
    count: 10,
    description: 'Utility-first styling, Responsive UI'
  },
  { 
    title: 'State Management', 
    color: 'from-purple-400 to-purple-600', 
    count: 8,
    description: 'Context API, Redux Toolkit'
  },
  { 
    title: 'API Integration', 
    color: 'from-fuchsia-400 to-fuchsia-600', 
    count: 12,
    description: 'REST APIs, Axios, GraphQL'
  },
  { 
    title: 'Full-Stack Apps', 
    color: 'from-pink-400 to-pink-600', 
    count: 14,
    description: 'Node.js, Express, MongoDB'
  }
];

const ProjectsSection = () => {
  return (
    <section className="py-12 px-4 sm:px-6 ">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-gray-800 dark:text-white">
            Web Development Roadmap
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-lg mx-auto">
            Master modern web development step-by-step
          </p>
          
          <div className="flex justify-center mt-3">
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
          </div>
        </div>

        <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`rounded-lg p-4 shadow-md bg-gradient-to-tr ${project.color} text-white transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 relative overflow-hidden group`}
            >
              {/* Animated background */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-semibold">{project.title}</h3>
                <span className="text-xs bg-black/20 px-2 py-1 rounded-full">
                  {project.count} projects
                </span>
              </div>
              
              {/* Description */}
              <p className="text-xs opacity-90 mb-3 relative z-10">{project.description}</p>
              
              {/* Progress indicator */}
              <div className="mb-3">
                <div className="h-1 w-full bg-black/20 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${project.color.replace('to', 'bg').replace('from', 'bg')}`}
                    style={{ width: `${Math.min(100, project.count * 6)}%` }}
                  ></div>
                </div>
              </div>
              
              <button className="w-full text-xs bg-white/10 hover:bg-white/20 py-1.5 rounded-md transition flex items-center justify-center">
                View Projects <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
// src/components/Leaderboard.jsx
import React, { useState } from 'react';

const Leaderboard = () => {
  const [activeTab, setActiveTab] = useState('contributors');
  const [timeframe, setTimeframe] = useState('monthly');

  // Sample data for top contributors
  const contributors = [
    { id: 1, name: 'Alex Johnson', username: '@alexj', score: 1845, projects: 12, streak: 28 },
    { id: 2, name: 'Sarah Williams', username: '@sarahw', score: 1672, projects: 9, streak: 42 },
    { id: 3, name: 'Michael Chen', username: '@mikec', score: 1598, projects: 11, streak: 35 },
    { id: 4, name: 'Emma Rodriguez', username: '@emmar', score: 1423, projects: 8, streak: 21 },
    { id: 5, name: 'David Kim', username: '@davidk', score: 1289, projects: 7, streak: 18 },
    { id: 6, name: 'Olivia Smith', username: '@olivias', score: 1120, projects: 6, streak: 14 },
  ];

  // Sample data for top projects
  const projects = [
    { id: 1, title: 'E-Commerce Dashboard', author: 'Alex Johnson', stars: 142, forks: 56 },
    { id: 2, title: 'AI Image Generator', author: 'Sarah Williams', stars: 128, forks: 42 },
    { id: 3, title: 'Fitness Tracker App', author: 'Michael Chen', stars: 98, forks: 37 },
    { id: 4, title: 'Recipe Sharing Platform', author: 'Emma Rodriguez', stars: 87, forks: 29 },
    { id: 5, title: 'Blockchain Explorer', author: 'David Kim', stars: 76, forks: 31 },
    { id: 6, title: 'Weather Forecast App', author: 'Olivia Smith', stars: 65, forks: 24 },
  ];

  return (
    <section className="py-16 px-4 sm:px-6 relative overflow-hidden">
      {/* Cosmic background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-900 rounded-full mix-blend-soft-light filter blur-[100px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/3 w-64 h-64 bg-blue-900 rounded-full mix-blend-soft-light filter blur-[80px] opacity-30"></div>
        <div className="absolute top-1/3 right-1/4 w-48 h-48 bg-indigo-900 rounded-full mix-blend-soft-light filter blur-[60px] opacity-40 animate-ping"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">
            Community Leaderboard
          </h2>
          <p className="mt-3 max-w-xl mx-auto text-gray-400">
            Recognizing our top contributors and most popular projects
          </p>
        </div>

        {/* Tabs and Filters */}
        <div className="bg-gradient-to-r from-[#0f172a] to-[#1e293b] border border-gray-800 rounded-xl shadow-xl p-4 mb-10">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <div className="flex space-x-1 mb-4 sm:mb-0">
              <button
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'contributors'
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                    : 'bg-[#1e293b] text-gray-300 hover:bg-[#2d3748]'
                  }`}
                onClick={() => setActiveTab('contributors')}
              >
                Top Contributors
              </button>
              <button
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'projects'
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                    : 'bg-[#1e293b] text-gray-300 hover:bg-[#2d3748]'
                  }`}
                onClick={() => setActiveTab('projects')}
              >
                Top Projects
              </button>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-gray-400 text-sm">Filter:</span>
              <select
                className="bg-[#0f172a] border border-gray-700 text-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value)}
              >
                <option value="weekly">This Week</option>
                <option value="monthly">This Month</option>
                <option value="alltime">All Time</option>
              </select>
            </div>
          </div>
        </div>

        {/* Leaderboard Content */}
        <div className="bg-gradient-to-br from-[#0f172a] to-[#1e293b] border border-gray-800 rounded-xl shadow-2xl overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-12 px-6 py-4 bg-gradient-to-r from-[#0f172a] to-[#1a2438] text-gray-400 text-sm font-semibold border-b border-gray-800">
            <div className="col-span-1 text-center">Rank</div>
            <div className="col-span-5">{activeTab === 'contributors' ? 'Contributor' : 'Project'}</div>
            <div className="col-span-3 text-center">{activeTab === 'contributors' ? 'Points' : 'Stars'}</div>
            <div className="col-span-3 text-center">{activeTab === 'contributors' ? 'Projects' : 'Forks'}</div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-gray-800">
            {activeTab === 'contributors' ? (
              contributors.map((contributor, index) => (
                <div
                  key={contributor.id}
                  className={`grid grid-cols-12 items-center px-6 py-5 hover:bg-[#1a2438] transition-all ${index < 3 ? 'bg-gradient-to-r from-[#0f172a]/70 to-[#1e293b]/70' : ''
                    }`}
                >
                  <div className="col-span-1 flex justify-center">
                    {index === 0 ? (
                      <div className="w-9 h-9 rounded-full bg-gradient-to-r from-yellow-500 to-amber-600 flex items-center justify-center text-white font-bold shadow-lg">
                        1
                      </div>
                    ) : index === 1 ? (
                      <div className="w-9 h-9 rounded-full bg-gradient-to-r from-gray-400 to-gray-600 flex items-center justify-center text-white font-bold shadow-lg">
                        2
                      </div>
                    ) : index === 2 ? (
                      <div className="w-9 h-9 rounded-full bg-gradient-to-r from-amber-700 to-amber-800 flex items-center justify-center text-white font-bold shadow-lg">
                        3
                      </div>
                    ) : (
                      <div className="text-gray-500 font-medium text-lg">{index + 1}</div>
                    )}
                  </div>
                  <div className="col-span-5 flex items-center">
                    <div className="bg-gray-800 border border-gray-700 rounded-xl w-12 h-12 mr-4 flex items-center justify-center">
                      <span className="text-xl">{contributor.name.charAt(0)}</span>
                    </div>
                    <div>
                      <div className="font-medium text-gray-200">{contributor.name}</div>
                      <div className="text-sm text-gray-500">{contributor.username}</div>
                    </div>
                  </div>
                  <div className="col-span-3 text-center">
                    <div className="font-bold text-xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                      {contributor.score}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      <span className="inline-flex items-center">
                        <span className="w-2 h-2 bg-green-500 rounded-full mr-1 animate-pulse"></span>
                        {contributor.streak} day streak
                      </span>
                    </div>
                  </div>
                  <div className="col-span-3 text-center">
                    <div className="font-bold text-xl text-gray-200">{contributor.projects}</div>
                    <div className="text-xs text-gray-500">projects</div>
                  </div>
                </div>
              ))
            ) : (
              projects.map((project, index) => (
                <div
                  key={project.id}
                  className="grid grid-cols-12 items-center px-6 py-5 hover:bg-[#1a2438] transition-all"
                >
                  <div className="col-span-1 text-center text-gray-500 font-medium text-lg">{index + 1}</div>
                  <div className="col-span-5 flex items-center">
                    <div className="bg-gray-800 border border-gray-700 rounded-xl w-12 h-12 mr-4 flex items-center justify-center">
                      <span className="text-xl">{project.title.charAt(0)}</span>
                    </div>
                    <div>
                      <div className="font-medium text-gray-200">{project.title}</div>
                      <div className="text-sm text-gray-500">by {project.author}</div>
                    </div>
                  </div>
                  <div className="col-span-3 text-center">
                    <div className="font-bold text-xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                      {project.stars}
                    </div>
                    <div className="text-xs text-gray-500">stars</div>
                  </div>
                  <div className="col-span-3 text-center">
                    <div className="font-bold text-xl text-gray-200">{project.forks}</div>
                    <div className="text-xs text-gray-500">forks</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-[#0f172a] to-[#1e293b] border border-gray-800 rounded-xl p-6 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-blue-600 rounded-full filter blur-[40px] opacity-30"></div>
            <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">1200+</div>
            <div className="text-gray-400 mt-2">Active Contributors</div>
            <div className="h-1.5 bg-gray-800 rounded-full mt-4">
              <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full w-3/4"></div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#0f172a] to-[#1e293b] border border-gray-800 rounded-xl p-6 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-purple-600 rounded-full filter blur-[40px] opacity-30"></div>
            <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">850+</div>
            <div className="text-gray-400 mt-2">Projects Submitted</div>
            <div className="h-1.5 bg-gray-800 rounded-full mt-4">
              <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full w-4/5"></div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#0f172a] to-[#1e293b] border border-gray-800 rounded-xl p-6 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-teal-600 rounded-full filter blur-[40px] opacity-30"></div>
            <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">42k+</div>
            <div className="text-gray-400 mt-2">Code Contributions</div>
            <div className="h-1.5 bg-gray-800 rounded-full mt-4">
              <div className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full w-2/3"></div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-14 text-center">
          <button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium px-6 py-3 rounded-lg shadow-lg transition-all transform hover:-translate-y-1 hover:shadow-xl inline-flex items-center group">
            View Full Leaderboard
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Leaderboard;
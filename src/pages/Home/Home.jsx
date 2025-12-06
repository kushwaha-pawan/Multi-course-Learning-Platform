import HomeHeader from './HomeHeader';
import ProjectsSection from "./ProjectsSection";
import TimelineSection from "./TimelineSection "
import Leaderboard from "./Leaderboard";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0e17] via-[#0f172a] to-[#0a0e17]">
      
      <div className="pt-14">
        <HomeHeader />
      </div>

      <section className="text-center py-12 md:py-20 px-4 sm:px-6 relative overflow-hidden">
        {/* Cosmic stars effect */}
        <div className="absolute inset-0 z-0">
          {[...Array(20)].map((_, i) => (
            <div 
              key={i}
              className="absolute rounded-full bg-white animate-pulse"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                width: `${Math.random() * 3 + 1}px`,
                height: `${Math.random() * 3 + 1}px`,
                opacity: Math.random() * 0.7 + 0.3,
                animationDuration: `${Math.random() * 3 + 2}s`
              }}
            />
          ))}
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="mb-12 text-center px-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight 
                 text-white 
                 bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 
                 bg-clip-text text-transparent 
                 animate-fade-in">
              Learn <span className="text-indigo-200">Coding</span> at <br />
              <span className="text-white font-bold animate-pulse inline-block mt-1">Lightning Speed 🚀</span>
            </h1>
          </div>

          <div className="mx-auto relative">
            <p className="mt-4 text-[#ccd1db] text-base sm:text-lg md:text-xl pb-1">
              Build real-world projects with step-by-step guidance and beginner-friendly roadmaps.
              <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-400 to-transparent"></span>
            </p>
          </div>
        </div>
      </section>

      <ProjectsSection />
      <TimelineSection />
      <Leaderboard />
    </div>
  );
};

export default Home;
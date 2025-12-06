import { Link } from 'react-router-dom';

const HomeHeader = () => {
  return (
    <header className="bg-gray-900 text-white border-t border-gray-700 shadow-sm z-10 relative">
      <div className="max-w-7xl mx-auto px-4">
        {/* Mobile scrollable container */}
        <div className="w-full overflow-x-auto">
          {/* Always centered inline-flex with responsive handling */}
          <nav className="inline-flex justify-center gap-2 sm:gap-3 py-2 min-w-full md:flex md:justify-center md:flex-wrap scrollbar-hide snap-x snap-mandatory">
            {/* Internal Links */}
            <NavButton to="/roadmap" colorClass="bg-gray-800 hover:bg-gray-700">
              Roadmap
            </NavButton>
            <NavButton to="/notes" colorClass="bg-gray-800 hover:bg-gray-700">
              Notes
            </NavButton>
            <NavButton to="/start" colorClass="bg-gray-800 hover:bg-gray-700">
              Where to Start
            </NavButton>
            <NavButton to="/blog" colorClass="bg-gray-800 hover:bg-gray-700">
              Blog
            </NavButton>

            {/* External Link */}
            <ExternalButton
              href="https://discord.gg/your-invite-code"
              colorClass="bg-indigo-600 hover:bg-indigo-500"
            >
              Community
            </ExternalButton>
          </nav>
        </div>
      </div>
    </header>
  );
};

const NavButton = ({ to, children, colorClass }) => (
  <Link to={to} className="snap-start shrink-0">
    <Button className={colorClass}>{children}</Button>
  </Link>
);

const ExternalButton = ({ href, children, colorClass }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="snap-start shrink-0"
  >
    <Button className={colorClass}>{children}</Button>
  </a>
);

const Button = ({ children, className }) => (
  <button
    className={`text-white px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm transition-all duration-300 transform hover:scale-105 active:scale-95 whitespace-nowrap ${className}`}
  >
    {children}
  </button>
);

export default HomeHeader;

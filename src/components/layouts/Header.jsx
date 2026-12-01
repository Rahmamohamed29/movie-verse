
import { Link, NavLink } from "react-router";
import ThemeToggle from "../shared/ThemeToggle";

const navLinkClass = ({ isActive }) =>
  `px-4 py-2 rounded-lg transition-all duration-300 ${
    isActive
      ? "bg-[#FF8659] text-[#241A2B] font-bold shadow-md shadow-[#FF8659]/20"
      : "text-[#725F69] dark:text-[#D0B9C1] hover:bg-[#FFE0D1] dark:hover:bg-[#493747] hover:text-[#241A2B] dark:hover:text-[#FFF0E8]"
  }`;

const Header = () => {
  return (
    <header className="bg-[#FFF0E8] dark:bg-[#241A2B] text-[#241A2B] dark:text-[#FFF0E8] border-b border-[#F0D8CC] dark:border-[#493747] shadow-lg transition-colors duration-300">

      <div className="container mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl sm:text-3xl font-bold tracking-wide hover:opacity-80 transition-opacity"
        >
          Movie<span className="text-[#FF8659]">Verse</span>
        </Link>

        {/* Theme Toggle */}
        <div className="ml-auto md:ml-0 md:order-3">
          <ThemeToggle />
        </div>

        {/* Navigation */}
        <nav
          aria-label="Main navigation"
          className="w-full md:w-auto md:order-2 flex items-center justify-center gap-2 sm:gap-4 md:gap-5"
        >
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/favorites" className={navLinkClass}>
            Favorites
          </NavLink>
        </nav>

      </div>
    </header>
  );
};

export default Header;

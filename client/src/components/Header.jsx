import { useState } from "react";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const {currentUser} = useSelector((state) => state.user)
    const location = useLocation();
    const isHome = location.pathname === "/";
    return (
        <header className={`${isHome ? "absolute top-0 left-0 right-0 bg-transparent border-transparent" : "sticky top-0 bg-gradient-to-b from-lux-bg/90 to-transparent backdrop-blur supports-[backdrop-filter]:bg-lux-bg/70 border-b border-white/5"} z-40`}>
            <div className="max-w-6xl mx-auto px-3 py-3 grid grid-cols-12 items-center gap-3">
                {/* Logo */}
                <div className="col-span-6 sm:col-span-3 flex">
                  <Link to='/'>
                      <h1 className="font-display font-semibold text-lg sm:text-2xl flex flex-wrap tracking-wide">
                          <span className="text-lux-gold">PearlOak</span>
                          <span className="text-lux-text ml-1">Realty</span>
                      </h1>
                  </Link>
                </div>

                {/* Centered Nav */}
                <nav className="hidden sm:flex col-span-6 justify-center">
                  <ul className="flex gap-8 font-medium text-lux-text">
                      <Link to='/'><li className="hover:text-lux-gold transition-colors cursor-pointer">Home</li></Link>
                      <Link to='/about'><li className="hover:text-lux-gold transition-colors cursor-pointer">About</li></Link>
                      <Link to={currentUser ? '/profile' : '/signin'}>
                        {currentUser ? (
                          <li className="hover:text-lux-gold transition-colors cursor-pointer">Profile</li>
                        ) : (
                          <li className="hover:text-lux-gold transition-colors cursor-pointer whitespace-nowrap">Sign In</li>
                        )}
                      </Link>
                  </ul>
                </nav>

                {/* Right: Transparent Search + CTA */}
                <div className="col-span-6 sm:col-span-3 flex items-center justify-end gap-3">
                  <form className="hidden sm:flex border border-white/15 px-3 py-2 rounded-full items-center focus-within:ring-1 focus-within:ring-lux-gold bg-transparent">
                      <SearchRoundedIcon className="text-lux-subtle" fontSize="small" />
                      <input
                          type="text"
                          placeholder="Search"
                          className="bg-transparent focus:outline-none w-32 sm:w-40 px-2 text-sm placeholder:text-lux-subtle text-lux-text"
                      />
                  </form>
                  <Link to='/about' className="hidden sm:block">
                    <button className="px-4 py-2 rounded-full bg-lux-gold text-black font-medium hover:bg-lux-goldMuted transition-colors">Enquire</button>
                  </Link>

                  {/* Mobile Hamburger */}
                  <div className="sm:hidden">
                      {menuOpen ? (
                          <CloseRoundedIcon
                              className="text-2xl cursor-pointer text-lux-text"
                              onClick={() => setMenuOpen(false)}
                          />
                      ) : (
                          <MenuRoundedIcon
                              className="text-2xl cursor-pointer text-lux-text"
                              onClick={() => setMenuOpen(true)}
                          />
                      )}
                  </div>
                </div>
            </div>

            {/* Mobile Dropdown Menu */}
            {menuOpen && (
                <ul className="sm:hidden bg-lux-card border-t border-white/10 shadow-lux flex flex-col gap-4 py-4 px-6 font-medium text-lux-text">
                    <Link to='/'>
                        <li className="hover:text-lux-gold transition-colors cursor-pointer">Home</li>
                    </Link>
                    <Link to='/about'>
                        <li className="hover:text-lux-gold transition-colors cursor-pointer">About</li>
                    </Link>

                    <Link to={currentUser ? '/profile' : '/signin'}>
                        {currentUser ? (
                            <li className="hover:text-lux-gold transition-colors cursor-pointer whitespace-nowrap">Profile</li>
                        ) : (
                            <li className="hover:text-lux-gold transition-colors cursor-pointer whitespace-nowrap">Sign In</li>
                        )}
                    </Link>
                    <li>
                      <form className="mt-2 flex items-center gap-2 border border-white/15 px-3 py-2 rounded-full bg-transparent">
                        <SearchRoundedIcon className="text-lux-subtle" fontSize="small" />
                        <input className="bg-transparent focus:outline-none flex-1 text-sm placeholder:text-lux-subtle text-lux-text" placeholder="Search" />
                      </form>
                    </li>
                </ul>
            )}
        </header>
    );
};

export default Header;

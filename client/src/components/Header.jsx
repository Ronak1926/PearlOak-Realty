import { useState } from "react";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const { currentUser } = useSelector((state) => state.user)
    const location = useLocation();
    const isHome = location.pathname === "/";
    return (
        <header className={`${isHome ? "absolute top-0 left-0 right-0 bg-transparent border-transparent" : "sticky top-0 bg-gradient-to-b from-lux-bg/90 to-transparent backdrop-blur supports-[backdrop-filter]:bg-lux-bg/70 border-b border-white/5"} z-40`}>
            <div className="max-w-6xl mx-auto px-3 py-3 grid grid-cols-12 items-center gap-3">
                <div className="col-span-6 sm:col-span-3 flex">
                    <div className="col-span-6 sm:col-span-3 flex">
                        <Link to="/">
                            <div className="flex items-center">
                               
                                <svg
                                    width="38"
                                    height="38"
                                    viewBox="0 0 64 64"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="shrink-0 mr-2"
                                    stroke="#c7a87b"
                                    strokeWidth="1.9"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M8 52h48" />
                                    <rect x="12" y="26" width="40" height="24" rx="2" />
                                    <path d="M10 26L32 12L54 26" />
                                    <path d="M20 26L32 17L44 26" />
                                    <path d="M14 32h36" />
                                    <path d="M18 50V32" />
                                    <path d="M24 50V32" />
                                    <path d="M40 50V32" />
                                    <path d="M46 50V32" />
                                    <rect x="16" y="34" width="4" height="5" rx="0.7" />
                                    <rect x="22" y="34" width="4" height="5" rx="0.7" />
                                    <rect x="38" y="34" width="4" height="5" rx="0.7" />
                                    <rect x="44" y="34" width="4" height="5" rx="0.7" />
                                    <path d="M30 50V38a4 4 0 0 1 8 0v12" />
                                    <path d="M30 38a4 4 0 0 1 8 0" />
                                    <circle cx="32.5" cy="44" r="0.6" />
                                    <circle cx="35.5" cy="44" r="0.6" />
                                    <path d="M28 50h12" />
                                </svg>

                                
                                <h1 className="font-display font-semibold text-lg sm:text-2xl flex flex-wrap tracking-wide">
                                    <span className="text-lux-gold">PearlOak</span>
                                    <span className="text-lux-text ml-1">Realty</span>
                                </h1>
                            </div>
                        </Link>
                    </div>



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

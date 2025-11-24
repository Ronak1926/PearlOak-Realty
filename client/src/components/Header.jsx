import { useState } from "react";
import { LuSearch } from "react-icons/lu";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const {currentUser} = useSelector((state) => state.user)
    return (
        <header className="bg-slate-200 shadow-md">
            <div className="flex justify-between items-center max-w-6xl mx-auto p-3">
                {/* Logo */}
                <Link to='/'>
                    <h1 className="font-bold text-sm sm:text-xl flex flex-wrap">
                        <span className="text-slate-500">PearlOak</span>
                        <span className="text-slate-700">Realty</span>
                    </h1>
                </Link>

                {/* Search */}
                <form className="bg-slate-100 p-2 rounded-full flex items-center shadow-sm focus-within:ring-1 focus-within:ring-slate-500">
                    <input
                        type="text"
                        placeholder="Search..."
                        className="bg-transparent focus:outline-none w-24 sm:w-72 px-2 text-sm sm:text-base"
                    />
                    <LuSearch className="text-slate-600 text-lg" />
                </form>

                {/* Desktop Menu */}
                <ul className="hidden sm:flex gap-6 font-medium text-slate-700">
                    <Link to='/'>
                        <li className="hover:text-slate-900 cursor-pointer">Home</li>
                    </Link>
                    <Link to='/about'>
                        <li className="hover:text-slate-900 cursor-pointer">About</li>
                    </Link>
                    <Link to={currentUser ? '/profile' : '/signin'}>

                    {currentUser ? (
                        <img
                            src={currentUser?.avatar || "https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-image-182145777.jpg"}
                            alt="profile"
                            className="rounded-full h-7 w-7 object-cover"
                            referrerPolicy="no-referrer"
                            loading="lazy"
                        />
                    ) : (
                         <li className="hover:text-slate-900 cursor-pointer whitespace-nowrap">Sign In</li>
                    )}
                       
                    </Link>
                </ul>

                {/* Mobile Hamburger */}
                <div className="sm:hidden">
                    {menuOpen ? (
                        <FaTimes
                            className="text-2xl cursor-pointer text-slate-700"
                            onClick={() => setMenuOpen(false)}
                        />
                    ) : (
                        <FaBars
                            className="text-2xl cursor-pointer text-slate-700"
                            onClick={() => setMenuOpen(true)}
                        />
                    )}
                </div>
            </div>

            {/* Mobile Dropdown Menu */}
            {menuOpen && (
                <ul className="sm:hidden bg-slate-100 shadow-md flex flex-col gap-4 py-4 px-6 font-medium text-slate-700">
                    <Link to='/'>
                        <li className="hover:text-slate-900 cursor-pointer">Home</li>
                    </Link>
                    <Link to='/about'>
                        <li className="hover:text-slate-900 cursor-pointer">About</li>
                    </Link>

                    <Link to={currentUser ? '/profile' : '/signin'}>

                    {currentUser ? (
                        <li className="hover:text-slate-900 cursor-pointer whitespace-nowrap">Profile</li>
                    ) : (
                         <li className="hover:text-slate-900 cursor-pointer whitespace-nowrap">Sign In</li>
                    )}
                       
                    </Link>
                  
                </ul>
            )}
        </header>
    );
};

export default Header;

import { useEffect, useState } from "react";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "@/redux/store";
import Logo from "../assets/PearlOakLogo_another.png";

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLight, setIsLight] = useState<boolean>(false);
  const { currentUser } = useSelector((state: RootState) => state.user);
  const location = useLocation();

  const isHome = location.pathname === "/";
  const isProfile = location.pathname === "/profile";

  const isProperties = location.pathname === "/properties";

  useEffect(() => {
    try {
      const saved = localStorage.getItem("theme");
      const light = saved === "light";
      setIsLight(light);
    } catch {
      setIsLight(false);
    }
  }, []);

  const headerStyle =
    isHome || isProfile
      ? "absolute top-0 left-0 right-0 bg-transparent border-transparent"
      : isProperties
        ? "relative bg-pearl-bg border-b border-white/10"
        : "sticky top-0 bg-pearl-bg border-b border-white/10 shadow-pearl";

  const textColor = isHome || isProfile ? "text-white" : "text-pearl-text";
  const iconColor = isHome || isProfile ? "text-white" : "text-pearl-text";
  const hoverColor = isHome || isProfile
    ? "hover:text-white"
    : isLight
      ? "hover:text-pearl-primary"
      : "hover:text-pearl-text/80";

  const searchBox = isHome || isProfile
    ? `bg-white/10 ${
        isLight ? "border-black/25" : "border-white/30"
      } focus-within:ring-white`
    : `bg-transparent ${
        isLight ? "border-black/25" : "border-white/20"
      } focus-within:ring-pearl-primary`;

  const searchPlaceholder = isHome || isProfile
    ? "placeholder:text-white/70"
    : "placeholder:text-lux-subtle";

  const LightDarkIcon = isHome || isProfile
    ? "text-white border-white/25 hover:border-white/40"
    : "";

  const mobileMenuBg = isHome || isProfile
    ? "bg-black/40 backdrop-blur text-white"
    : "bg-pearl-card text-pearl-text";
  const handleToggleTheme = () => {
    const nextIsLight = !isLight;
    setIsLight(nextIsLight);

    const root = document.documentElement;
    if (nextIsLight) {
      root.classList.add("light");
      localStorage.setItem("theme", "light");
    } else {
      root.classList.remove("light");
      localStorage.setItem("theme", "dark");
    }
  };

  return (
    <header className={`${headerStyle} z-40`}>
      <div className="max-w-6xl mx-auto px-4 py-3 grid grid-cols-12 items-center gap-3">
        <div className="col-span-6 sm:col-span-3 flex">
          <Link to="/">
            <div className="flex items-center gap-2">
              <img src={Logo} alt="Logo" className="w-12" />
              <h1 className={`font-display font-semibold text-xl ${textColor}`}>
                <span>PearlOak</span> Realty
              </h1>
            </div>
          </Link>
        </div>

        <nav className="hidden sm:flex col-span-6 justify-center">
          <ul className={`flex gap-8 font-medium ${textColor}`}>
            <Link to="/">
              <li className={`${hoverColor} cursor-pointer`}>Home</li>
            </Link>
            <Link to="/properties">
              <li className={`${hoverColor} cursor-pointer`}>Properties</li>
            </Link>
            <Link to="/about">
              <li className={`${hoverColor} cursor-pointer`}>About</li>
            </Link>

            <Link to={currentUser ? "/profile" : "/signin"}>
              <li className={`${hoverColor} cursor-pointer`}>
                {currentUser ? "Profile" : "Sign In"}
              </li>
            </Link>
          </ul>
        </nav>

        <div className="col-span-6 sm:col-span-3 flex items-center justify-end gap-3">
          <form
            className={`hidden sm:flex px-3 py-2 rounded-full items-center border shadow-lux ${searchBox} ${isHome || isProfile ? "border-white/25" : ""}`}
          >
            <SearchRoundedIcon className={`${iconColor}`} fontSize="small" />

            <input
              type="text"
              placeholder="Search"
              className={`bg-transparent focus:outline-none w-40 px-2 text-sm ${textColor} ${searchPlaceholder}`}
            />
          </form>

          <button
            aria-label="Toggle Theme"
            onClick={handleToggleTheme}
            className={`inline-flex items-center justify-center w-9 h-9 rounded-full border text-pearl-text bg-transparent transition-colors ${
              isLight
                ? "border-black/25 hover:border-black/40"
                : "border-white/25 hover:border-white/40"
            } ${isHome || isProfile ? LightDarkIcon : ""}`}
            title={isLight ? "Switch to dark" : "Switch to light"}
          >
            {isLight ? (
              <DarkModeRoundedIcon
                fontSize="small"
                // className={isHome ? LightDarkIcon : ""}
              />
            ) : (
              <LightModeRoundedIcon
                fontSize="small"
                // className={isHome ? LightDarkIcon : ""}
              />
            )}
          </button>

          <div className="sm:hidden">
            {menuOpen ? (
              <CloseRoundedIcon
                className={`text-2xl cursor-pointer ${iconColor}`}
                onClick={() => setMenuOpen(false)}
              />
            ) : (
              <MenuRoundedIcon
                className={`text-2xl cursor-pointer ${iconColor}`}
                onClick={() => setMenuOpen(true)}
              />
            )}
          </div>
        </div>
      </div>

      {menuOpen && (
        <ul
          className={`sm:hidden border-t border-white/10 shadow-lux flex flex-col gap-4 py-4 px-6 font-medium ${mobileMenuBg}`}
        >
          <Link to="/">
            <li className={`${hoverColor} cursor-pointer`}>Home</li>
          </Link>
          <Link to="/properties">
            <li className={`${hoverColor} cursor-pointer`}>Properties</li>
          </Link>
          <Link to="/about">
            <li className={`${hoverColor} cursor-pointer`}>About</li>
          </Link>

          <Link to={currentUser ? "/profile" : "/signin"}>
            <li className={`${hoverColor} cursor-pointer`}>
              {currentUser ? "Profile" : "Sign In"}
            </li>
          </Link>

          <li>
            <form
              className={`mt-2 flex items-center gap-2 px-3 py-2 rounded-full border ${searchBox}`}
            >
              <SearchRoundedIcon className={`${iconColor}`} fontSize="small" />
              <input
                placeholder="Search"
                className={`bg-transparent focus:outline-none flex-1 text-sm ${textColor} ${searchPlaceholder}`}
              />
            </form>
          </li>
        </ul>
      )}
    </header>
  );
};

export default Header;

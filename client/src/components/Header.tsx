import { useEffect, useState } from 'react'
import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import MenuRoundedIcon from '@mui/icons-material/MenuRounded'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
import { Link, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import type { RootState } from '@/redux/store'
import Logo from "../assets/PearlOakLogo_another.png"
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded'
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded'
const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const { currentUser } = useSelector((state: RootState) => state.user)
  const location = useLocation()
  const [isLight, setIsLight] = useState<boolean>(false)
  const isHome = location.pathname === '/'

  useEffect(() =>{
      const saved = localStorage.getItem('theme')
      const light = saved === 'light'
      setIsLight(light)
  }, [])

  const toggleTheme = () => {
    const root = document.documentElement
    const nextIsLight = !isLight
    setIsLight(nextIsLight)
    if (nextIsLight) {
      root.classList.add('light')
      localStorage.setItem('theme', 'light')
    } else {
      root.classList.remove('light')
      localStorage.setItem('theme','dark')
    }
  }
  return (
    <header
      className={`${
        isHome
          ? 'absolute top-0 left-0 right-0 bg-transparent border-transparent'
          : 'sticky top-0 bg-gradient-to-b from-lux-bg/90 to-transparent backdrop-blur supports-[backdrop-filter]:bg-lux-bg/70 border-b border-white/5'
      } z-40`}
    >
      <div className="max-w-6xl mx-auto px-3 py-3 grid grid-cols-12 items-center gap-3">
        <div className="col-span-6 sm:col-span-3 flex">
           <Link to="/">
              <div className="flex items-center">
                  
                  <img src={Logo} alt="Logo" className='w-14' />


                  
                  <h1 className="font-display font-semibold text-lg sm:text-2xl flex flex-wrap tracking-wide">
                      <span className="text-lux-gold">PearlOak</span>
                      <span className="text-lux-text ml-1">Realty</span>
                  </h1>
              </div>
          </Link>
        </div>

        <nav className="hidden sm:flex col-span-6 justify-center">
          <ul className="flex gap-8 font-medium text-lux-text">
            <Link to="/">
              <li className="hover:text-lux-gold transition-colors cursor-pointer">Home</li>
            </Link>
            <Link to="/about">
              <li className="hover:text-lux-gold transition-colors cursor-pointer">About</li>
            </Link>
            <Link to={currentUser ? '/profile' : '/signin'}>
              {currentUser ? (
                <li className="hover:text-lux-gold transition-colors cursor-pointer">Profile</li>
              ) : (
                <li className="hover:text-lux-gold transition-colors cursor-pointer whitespace-nowrap">Sign In</li>
              )}
            </Link>
          </ul>
        </nav>

        <div className="col-span-6 sm:col-span-3 flex items-center justify-end gap-3">
          <form className={`hidden sm:flex border border-white/25 px-3 py-2 rounded-full items-center focus-within:ring-1 focus-within:ring-lux-gold bg-transparent ${isLight? "border-black/25": "border-white/25"}`}>
            <SearchRoundedIcon className="text-lux-subtle" fontSize="small" />
            <input
              type="text"
              placeholder="Search"
              className="bg-transparent focus:outline-none w-32 sm:w-40 px-2 text-sm placeholder:text-lux-subtle text-lux-text"
            />
          </form>

          <button
            aria-label='Toggle Theme'
            onClick={toggleTheme}
            className={`inline-flex items-center justify-center w-9 h-9 rounded-full border text-lux-text bg-transparent transition-colors ${isLight? "border-black/25 hover:border-black/30": "border-white/25 hover:border-white/30"}`}
            title={isLight ? 'Switch to dark' : 'Switch to light'}
            >
              {isLight ? (
              <DarkModeRoundedIcon fontSize="small" />
              ) : (
                <LightModeRoundedIcon fontSize="small" />
              )}
            </button>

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

      {menuOpen && (
        <ul className="sm:hidden bg-lux-card border-t border-white/10 shadow-lux flex flex-col gap-4 py-4 px-6 font-medium text-lux-text">
          <Link to="/">
            <li className="hover:text-lux-gold transition-colors cursor-pointer">Home</li>
          </Link>
          <Link to="/about">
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
              <input
                className="bg-transparent focus:outline-none flex-1 text-sm placeholder:text-lux-subtle text-lux-text"
                placeholder="Search"
              />
            </form>
          </li>
        </ul>
      )}
    </header>
  )
}

export default Header

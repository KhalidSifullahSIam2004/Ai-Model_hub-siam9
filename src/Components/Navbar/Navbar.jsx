import { useState } from 'react'
import logo from '../../assets/logo.png'



const NavBar = () => {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <div className="navbar bg-base-100 px-4 py-3 shadow-sm relative z-10 border-b border-base-200">
        <div className="navbar-start flex-1 gap-2">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="btn btn-ghost text-lg normal-case md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? '×' : '☰'}
          </button>
          <div className="flex items-center gap-2 font-bold text-xl">
            <img className="w-10" src={logo} alt="Ai Hub logo" />
            Ai Hub
          </div>
        </div>

      <div className="navbar-center hidden md:flex md:px-10">
        <ul className="menu menu-horizontal gap-10 px-1 text-lg">
          <li>
            <a>Home</a>
          </li>
          <li>
            <a>About</a>
          </li>
          <li>
            <a>Services</a>
          </li>
          <li>
            <a>Contact</a>
          </li>
        </ul>
      </div>

        <div className="navbar-end gap-5">
          <a className="btn bg-red-500 rounded-full text-white text-sm normal-case hidden md:inline-flex">
            Get in Touch
          </a>
        </div>
      </div>

      <div
        className={`md:hidden border-b border-base-200 bg-base-100 shadow-sm transition-all duration-800 overflow-hidden ${
          mobileOpen ? 'max-h-[360px] pb-6' : 'max-h-0'
        }`}
      >
        <div className="flex items-center px-4 pt-5 gap-2 text-lg font-semibold">
          <img className="w-8" src={logo} alt="Ai Hub logo" />
          Menu
        </div>
        <ul className="px-4 pt-4 flex flex-col gap-3 text-lg">
          <li>
            <button type="button" className="text-left font-medium w-full text-base-content/70">
              Home
            </button>
          </li>
          <li>
            <button type="button" className="text-left font-medium w-full text-base-content/70">
              About
            </button>
          </li>
          <li>
            <button type="button" className="text-left font-medium w-full text-base-content/70">
              Services
            </button>
          </li>
          <li>
            <button type="button" className="text-left font-medium w-full text-base-content/70">
              Contact
            </button>
          </li>
          <li>
            <a className="btn bg-red-500 rounded-full text-white normal-case w-full justify-center" href="#">
              Get in Touch
            </a>
          </li>
        </ul>
      </div>
    </>
  );
};

export default NavBar;

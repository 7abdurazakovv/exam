import React from "react";
import logo from "../assets/trafox.logo.png";
import HeaderTelefon from "../assets/telefon.png";
import Savatcha from "../assets/Savatcha.png";

const navLinks = ["Home", "Features", "Pages", "Blogs", "Contact"];

function ChevronDown() {
  return (
    <svg
      className="h-3 w-3 opacity-80"
      viewBox="0 0 12 12"
      fill="none" 
      aria-hidden="true"
    >
      <path
        d="M2.5 4.5L6 8L9.5 4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M5 20c0-3.866 3.134-7 7-7s7 3.134 7 7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      className="h-6 w-6"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Header() {
  return (
    <header className="absolute top-0 right-0 left-0 z-50">
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 lg:px-10">
        <a href="#" className="shrink-0">
          <img src={logo} alt="Travox logo" className="h-14 w-auto" />
        </a>

        <ul className="hidden items-center gap-8 xl:flex">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href="#"
                className="flex items-center gap-1.5 text-[15px] font-medium text-white transition hover:text-white/80"
              >
                {link}
                <ChevronDown />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4 sm:gap-5">
          <div className="hidden items-center gap-3 md:flex">
            <img
              src={HeaderTelefon}
              alt=""
              className="h-10 w-10"
              aria-hidden="true"
            />
            <div className="text-white">
              <p className="text-xs text-white/70">Call Us:</p>
              <p className="text-sm font-semibold tracking-wide">123-343-4444</p>
            </div>
          </div>

          <img src={Savatcha} alt="Shopping cart" className="h-8 w-auto" />

          <button
            type="button"
            className="hidden items-center gap-2 rounded-full border border-white/70 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10 sm:flex"
          >
            <UserIcon />
            Login
          </button>

          <button
            type="button"
            className="text-white xl:hidden"
            aria-label="Open menu"
          >
            <MenuIcon />
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Header;

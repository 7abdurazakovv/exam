import React from "react";
import logo from "../assets/trafox.logo.png";

const quickLinks = ["Home", "About Us", "Services", "Blogs", "Contact Us"];
const utilityPages = ["Team", "Shop", "Cart", "Wishlist", "Faq"];

function Footer() {
  return (
    <footer className="bg-[#1a1f3a] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <img src={logo} alt="Travox" className="mb-5 h-12 w-auto" />
            <p className="mb-6 text-sm leading-relaxed text-white/60">
              Pharetra maecenas felIs vestibulum convallis mollis nullam
              consectetur ut prae sent sapien, velit morbi cras tincidunt.
            </p>
            <div className="mb-6 flex overflow-hidden rounded-full bg-white">
              <input
                type="email"
                placeholder="Enter your mail"
                className="flex-1 px-4 py-3 text-sm text-gray-800 outline-none"
              />
              <button
                type="button"
                className="bg-[#7B2CBF] px-5 text-white transition hover:bg-[#6928a8]"
              >
                →
              </button>
            </div>
            <div className="flex gap-3">
              {["INS", "TG", "TW",].map((icon) => (
                <a
                  key={icon}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-xs font-bold text-white/70 transition hover:border-[#7B2CBF] hover:text-white"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-lg font-bold">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-white/60 transition hover:text-white"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-lg font-bold">Information</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li className="flex items-start gap-3">
                <span>📍</span>
                <span>Los Angeles, CA, USA</span>
              </li>
              <li className="flex items-start gap-3">
                <span>📞</span>
                <span>123-343-4444</span>
              </li>
              <li className="flex items-start gap-3">
                <span>🕐</span>
                <span>
                  Mon - Sat: 8 Am - 5 Pm
                  <br />
                  Sunday: CLOSED
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-lg font-bold">Utility Pages</h4>
            <ul className="space-y-3">
              {utilityPages.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-white/60 transition hover:text-white"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-white/40">
          Copyright 2025, Tourex All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;

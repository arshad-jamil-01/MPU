import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Nav3 = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation(); // current route

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Academic", path: "/academic" },
    { name: "Examination", path: "/exam" },
    { name: "Admission", path: "/admission" },
    { name: "Placement", path: "/placement" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      {/* Desktop & Tablet Navbar */}
      <div className="nav w-full bg-[#1A2F59] text-white font-medium hidden md:flex items-center justify-around text-base h-18">
        {links.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.path}
              to={link.path}
              className={`relative py-1 ${
                isActive
                  ? "text-yellow-400 after:block after:w-full after:h-0.5 after:bg-yellow-400 after:absolute after:-bottom-1 after:left-0"
                  : "hover:text-yellow-400 hover:after:block hover:after:w-full hover:after:h-0.5 hover:after:bg-yellow-400 hover:after:absolute hover:after:-bottom-1 hover:after:left-0"
              }`}
            >
              {link.name}
            </Link>
          );
        })}
      </div>

      {/* Mobile Navbar */}
      <div className="md:hidden w-full bg-[#1A2F59]">
        <div className="flex items-center justify-between px-4 py-3">
          {/* Hamburger */}
          <div
            className="flex flex-col gap-1.5 cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span
              className={`w-6 h-0.5 bg-white transition-transform ${
                isOpen ? "rotate-45 translate-y-1.5" : ""
              }`}
            ></span>
            <span
              className={`w-6 h-0.5 bg-white transition-opacity ${
                isOpen ? "opacity-0" : ""
              }`}
            ></span>
            <span
              className={`w-6 h-0.5 bg-white transition-transform ${
                isOpen ? "-rotate-45 -translate-y-1.5" : ""
              }`}
            ></span>
          </div>
        </div>

        {/* Mobile Menu Links */}

        {isOpen && (
          <div className="flex flex-col gap-3 px-4 pb-4 text-white">
            {links.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative py-1 text-base ${
                    isActive
                      ? "text-yellow-400 border-b-2 border-yellow-400"
                      : "hover:text-yellow-400 hover:border-b-2 hover:border-yellow-400"
                  }`}
                  onClick={() => setIsOpen(false)} // close menu on click
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
};

export default Nav3;


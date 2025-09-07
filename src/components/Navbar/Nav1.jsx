
import React, { useState } from "react";
import { Link } from "react-router-dom";

const TopNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full bg-[#C89924]">
      <nav className="flex justify-end items-center px-4 py-2 relative">
  
        {/* Desktop Links */}
        <div className="hidden md:flex gap-6">
          <Link
            to="https://accsoft.mpu.ac.in/Accsoft/Login.aspx"
            target="_blank"
            className="text-white hover:underline"
          >
            Staff Login
          </Link>
          <Link
            to="https://accsoft.mpu.ac.in/Accsoft/studentlogin.aspx"
            target="_blank"
            className="text-white hover:underline"
          >
            Student Login
          </Link>
          <Link to="/admission" className="text-white hover:underline">
            Admission
          </Link>
        </div>

        {/* Hamburger Icon */}
        <div
          className="md:hidden flex flex-col gap-1 cursor-pointer"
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

        {/* Mobile Menu */}
        {isOpen && (
          <div className="absolute top-full left-0 w-full bg-[#C89924] flex flex-col items-center gap-2 py-4 md:hidden">
            <Link
              to="https://accsoft.mpu.ac.in/Accsoft/Login.aspx"
              target="_blank"
              className="text-white hover:underline"
            >
              Staff Login
            </Link>
            <Link
              to="https://accsoft.mpu.ac.in/Accsoft/studentlogin.aspx"
              target="_blank"
              className="text-white hover:underline"
            >
              Student Login
            </Link>
            <Link to="/admission" className="text-white hover:underline">
              Admission
            </Link>
          </div>
        )}
      </nav>
    </div>
  );
};

export default TopNavbar;


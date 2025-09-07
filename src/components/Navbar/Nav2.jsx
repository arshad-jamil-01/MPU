import React, { useState, useEffect } from "react";

const NavbarImages = () => {
  const images = [
    "https://chirayuuniversity.ac.in/assets/images/ugc.png",
    "https://chirayuuniversity.ac.in/assets/images/mppara.png",
    "https://chirayuuniversity.ac.in/assets/images/mppara.png",
    "https://chirayuuniversity.ac.in/assets/images/mppara.png",
    "https://chirayuuniversity.ac.in/assets/images/mppara.png",
    "https://chirayuuniversity.ac.in/assets/images/mpnrc.png",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="flex justify-between items-center overflow-hidden w-full bg-white h-17">
      {/* Left Logo */}
      <img
        className="w-40 h-12 sm:w-56 sm:h-16 md:w-72 md:h-20 lg:w-[21rem] lg:h-24 object-contain p-2 sm:p-3 md:p-4"
        src="https://mpu.ac.in/images/logo.png"
        alt="Logo"
      />

      {/* Right Rotating Image */}
      <img
        className="w-20 h-12 sm:w-28 sm:h-16 md:w-32 md:h-20 lg:w-36 lg:h-24 object-contain p-2 sm:p-3 md:p-4 transition-all duration-500 ease-in-out"
        src={images[currentIndex]}
        alt="Dynamic"
      />
    </div>
  );
};

export default NavbarImages;

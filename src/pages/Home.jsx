
// import React from 'react';

// const Home = () => {
//   return (
//     <div className="w-full h-[calc(100vh-26.7vh)] overflow-hidden">
      
//       <img
//         //src="https://mpu.ac.in/uploads/slider/slider_44.jpg"
//         src='https://mpu.ac.in/uploads/scheme/11-07-2025.jpeg'
//         alt="MPU Slider"
//         className="w-full h-full object-cover object-center"
//       />
     
//     </div>
//   );
// };

// export default Home;


import React, { useState, useEffect } from 'react';

const Home = () => {
  // Images array
  const images = [
    'https://mpu.ac.in/uploads/slider/666.jpg',
     'https://mpu.ac.in/uploads/slider/666.jpg',
    'https://mpu.ac.in/uploads/scheme/11-07-2025.jpeg',
    'https://mpu.ac.in/uploads/slider/999.jpg',
    'https://mpu.ac.in/uploads/slider/slider_44.jpg',
    'https://mpu.ac.in/uploads/slider/slider_55.jpg',
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Change image every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000); // 3000ms = 3 seconds

    return () => clearInterval(interval); // cleanup
  }, []);

  return (
    <div className="w-full  overflow-hidden relative">
      <img
        src={images[currentIndex]}
        alt="MPU Slider"
        className="w-full h-full object-cover object-center transition-opacity duration-1000"
      />
    </div>
  );
};

export default Home;



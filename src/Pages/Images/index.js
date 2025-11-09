import React, { useState, useEffect } from 'react';

const images = [
  'https://picsum.photos/id/237/200/300',
  'https://picsum.photos/id/236/200/300',
  'https://picsum.photos/id/235/200/300',
  'https://picsum.photos/id/234/200/300',
  'https://picsum.photos/id/233/200/300',
];

export default function ImageSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev >= images.length - 1 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleLeft = () => {
    setActive((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleRight = () => {
    setActive((prev) => (prev >= images.length - 1 ? 0 : prev + 1));
  };

  const getPrevIndex = (index) => (index === 0 ? images.length - 1 : index - 1);
  const getNextIndex = (index) => (index >= images.length - 1 ? 0 : index + 1);

  return (
    <>
      <h1 className="text-3xl font-bold" data-testid="images-page-title">
        Image Slider
      </h1>
      <div className="flex justify-center items-center min-h-screen bg-gray-900">
        <button
          onClick={handleLeft}
          className="h-12 w-12 mx-4 cursor-pointer hover:opacity-70 transition-opacity bg-white rounded-full flex items-center justify-center"
        >
          <span className="text-2xl">‹</span>
        </button>

        <div className="overflow-hidden w-full max-w-4xl">
          <div className="flex justify-center items-center gap-4 px-4">
            {/* Previous Image - Half Visible */}
            <div className="w-48 h-72 flex-shrink-0 opacity-50">
              <img
                src={images[getPrevIndex(active)]}
                alt="previous"
                className="h-full w-full object-cover border-4 border-gray-400 rounded-lg"
              />
            </div>

            {/* Active Image - Full Visible */}
            <div className="w-64 h-80 flex-shrink-0 transition-all duration-500">
              <img
                src={images[active]}
                alt="active"
                className="h-full w-full object-cover border-4 border-white rounded-lg shadow-lg"
              />
            </div>

            {/* Next Image - Half Visible */}
            <div className="w-48 h-72 flex-shrink-0 opacity-50">
              <img
                src={images[getNextIndex(active)]}
                alt="next"
                className="h-full w-full object-cover border-4 border-gray-400 rounded-lg"
              />
            </div>
          </div>
        </div>

        <button
          onClick={handleRight}
          className="h-12 w-12 mx-4 cursor-pointer hover:opacity-70 transition-opacity bg-white rounded-full flex items-center justify-center"
        >
          <span className="text-2xl">›</span>
        </button>

        {/* Indicators */}
        <div className="absolute bottom-8 flex gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setActive(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                active === index ? 'bg-white w-8' : 'bg-gray-500'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </>
  );
}

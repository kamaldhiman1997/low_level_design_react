import React from 'react';

export default function Shimmer() {
  return Array.from({ length: 20 }).map((_, index) => (
    <div
      key={`shimmer-${index}`}
      className="shimmer-box border border-gray-400  bg-gray-200 h-40 w-40 m-4  animate-pulse"
    ></div>
  ));
}

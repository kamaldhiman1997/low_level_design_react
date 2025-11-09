import React from 'react';

export default function MemeBox({ meme }) {
  const { preview, title } = meme;
  return (
    <div
      key={title}
      className=" border border-gray-400 meme bg-gray-200 h-40 w-40 m-4"
    >
      <img className="w-full h-full" src={preview[0]} alt="" />
      <p className="text-center font-bold ">{title}</p>
    </div>
  );
}

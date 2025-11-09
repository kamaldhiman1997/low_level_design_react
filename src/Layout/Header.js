import React from 'react';
import { Link } from 'react-router';

export default function Header() {
  return (
    <div className="flex justify-between items-center p-4 bg-gray-200">
      <header className="text-3xl font-bold ">Header</header>
      <ul className="flex gap-4 text-xl items-center list-none mr-4 ">
        <li className="mr-4">
          <Link to="/about">About</Link>
        </li>
        <li className="mr-4">
          <Link to="/profile" data-testid="profile-link">
            Profile
          </Link>
        </li>
        <li className="mr-4">
          <Link to="/slider">Slider</Link>
        </li>
        <li className="mr-4">
          <Link to="/pagination">Pagination</Link>
        </li>
      </ul>
    </div>
  );
}

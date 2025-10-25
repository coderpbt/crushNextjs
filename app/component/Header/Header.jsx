"use client";
import Link from "next/link";
import React, { useState } from "react";
import { Menu, X } from "lucide-react"; // modern lightweight icons

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <header className="shadow-lg bg-white fixed md:relative top-0 left-0 right-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-3">
            {/* Logo */}
            <div className="border-black border-solid py-1 px-2 border-2 rounded-lg">
              <Link
                className="text-2xl font-bold font-primary text-black"
                href="/"
              >
                Next Logo
              </Link>
            </div>

            {/* Desktop Menu */}
            <nav className="hidden md:block">
              <ul className="flex gap-6">
                <li>
                  <Link
                    className="font-medium text-black hover:text-secondary"
                    href="/"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    className="font-medium text-black hover:text-secondary"
                    href="/about"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    className="font-medium text-black hover:text-secondary"
                    href="/blogs"
                  >
                    Blogs
                  </Link>
                </li>
                <li>
                  <Link
                    className="font-medium text-black hover:text-secondary"
                    href="/posts"
                  >
                    Posts
                  </Link>
                </li>
              </ul>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-black"
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Offcanvas Menu */}
        <div
          className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg z-40 transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex justify-between items-center p-4 border-b">
            <h2 className="text-xl font-bold font-primary">Menu</h2>
            <button onClick={toggleMenu}>
              <X size={26} />
            </button>
          </div>

          <nav className="p-4">
            <ul className="space-y-4">
              <li>
                <Link
                  href="/"
                  className="block text-black hover:text-secondary"
                  onClick={toggleMenu}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="block text-black hover:text-secondary"
                  onClick={toggleMenu}
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/blogs"
                  className="block text-black hover:text-secondary"
                  onClick={toggleMenu}
                >
                  Blogs
                </Link>
              </li>
              <li>
                <Link
                  href="/posts"
                  className="block text-black hover:text-secondary"
                  onClick={toggleMenu}
                >
                  Posts
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* Overlay (when menu open) */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-40 z-30"
            onClick={toggleMenu}
          ></div>
        )}
      </header>

      {/* Push content below header */}
      <div className="pt-20"></div>
    </>
  );
};

export default Header;

"use client";
import { useState } from "react";
import Link from "next/link";
import ThemeToggler from "./themeToggler";

// Plain Tailwind navbar (replaces flowbite-react's Navbar, which pinned
// React 18 and pulled in contentlayer, OpenTelemetry and a native sharp).
// Same look: brand on the left, links on the right, a toggle on mobile.
const linkText =
  "self-center mr-3 text-xl font-semibold text-gray-500 whitespace-nowrap dark:text-white";

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <nav className="border-gray-200 bg-white px-2 py-2.5 dark:border-gray-700 dark:bg-gray-800 sm:px-4">
        <div className="flex flex-wrap items-center justify-between">
          <Link href="/" className="flex items-center">
            <span className="self-center ml-3 text-xl font-semibold text-gray-500 whitespace-nowrap dark:text-white">
              Fabrice Madre
            </span>
          </Link>
          <button
            type="button"
            className="inline-flex items-center rounded-lg p-2 text-sm text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600 md:hidden"
            aria-controls="navbar-links"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Open main menu</span>
            <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path
                fillRule="evenodd"
                d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                clipRule="evenodd"
              />
            </svg>
          </button>
          <div
            id="navbar-links"
            className={`${open ? "block" : "hidden"} w-full md:block md:w-auto`}
          >
            <ul className="mt-4 flex flex-col md:mt-0 md:flex-row md:space-x-8 md:text-sm md:font-medium">
              <li>
                <Link href="/blog" className="block py-2 pl-3 pr-4 md:p-0" aria-current="page">
                  <span className={linkText}>My blog</span>
                </Link>
              </li>
              <li>
                <Link href="/projects" className="block py-2 pl-3 pr-4 md:p-0">
                  <span className={linkText}>Projects</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <div className="flex items-center justify-end px-3 py-1">
        <ThemeToggler />
      </div>
    </>
  );
}

export default Navbar;

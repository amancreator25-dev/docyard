import React from "react";
import { Link } from "react-router-dom";
import Logo from "../Logo";

function Footer() {
  return (
    <footer className="bg-primary text-white border-t border-primary-dark">
      <div className="w-full px-8 md:px-12 lg:px-20 xl:px-28 py-16">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">

          {/* Brand */}
          <div className="lg:col-span-5">
            <Logo width="120px" />

            <p className="mt-6 max-w-md leading-7 text-blue-100">
              DocYard is a secure digital archive platform where students,
              researchers, educators and professionals can upload, organize,
              discover and manage documents from one place.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full bg-secondary px-3 py-1 text-sm">
                React
              </span>

              <span className="rounded-full bg-secondary px-3 py-1 text-sm">
                Appwrite
              </span>

              <span className="rounded-full bg-secondary px-3 py-1 text-sm">
                Tailwind CSS
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="mb-5 text-lg font-semibold">
              Navigation
            </h3>

            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-blue-100 transition hover:text-accent"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/all-posts"
                  className="text-blue-100 transition hover:text-accent"
                >
                  Documents
                </Link>
              </li>

              <li>
                <Link
                  to="/add-post"
                  className="text-blue-100 transition hover:text-accent"
                >
                  Upload
                </Link>
              </li>

              <li>
                <Link
                  to="/"
                  className="text-blue-100 transition hover:text-accent"
                >
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="lg:col-span-2">
            <h3 className="mb-5 text-lg font-semibold">
              Support
            </h3>

            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-blue-100 transition hover:text-accent"
                >
                  Help Center
                </Link>
              </li>

              <li>
                <Link
                  to="/"
                  className="text-blue-100 transition hover:text-accent"
                >
                  Contact
                </Link>
              </li>

              <li>
                <Link
                  to="/"
                  className="text-blue-100 transition hover:text-accent"
                >
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link
                  to="/"
                  className="text-blue-100 transition hover:text-accent"
                >
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-3">
            <h3 className="mb-5 text-lg font-semibold">
              Resources
            </h3>

            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-blue-100 transition hover:text-accent"
                >
                  Research Papers
                </Link>
              </li>

              <li>
                <Link
                  to="/"
                  className="text-blue-100 transition hover:text-accent"
                >
                  Government Documents
                </Link>
              </li>

              <li>
                <Link
                  to="/"
                  className="text-blue-100 transition hover:text-accent"
                >
                  Articles
                </Link>
              </li>

              <li>
                <Link
                  to="/"
                  className="text-blue-100 transition hover:text-accent"
                >
                  Thesis & Reports
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="my-10 border-t border-blue-800"></div>

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-5 md:flex-row">

          <p className="text-sm text-blue-200">
            © {new Date().getFullYear()} DocYard. All Rights Reserved.
          </p>

          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-blue-200 transition hover:text-accent"
            >
              GitHub
            </a>

            <a
              href="#"
              className="text-blue-200 transition hover:text-accent"
            >
              LinkedIn
            </a>

            <a
              href="#"
              className="text-blue-200 transition hover:text-accent"
            >
              Portfolio
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
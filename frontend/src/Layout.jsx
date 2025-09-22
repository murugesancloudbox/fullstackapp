import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Layout({ children }) {
  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Header */}
      <header className="bg-dark text-white text-center py-1 fixed-top">
        <h1>My Website</h1>
      </header>

      {/* Navigation Menu */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary mt-4">
        <div className="container">
          <a className="navbar-brand" href="/">
            Brand
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link active" href="/">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/about">
                  About
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/contact">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Main Body */}
      <main className="flex-grow-1 container-fluid my-4">{children}</main>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3 mt-auto">
        <p className="mb-0">&copy; {new Date().getFullYear()} My Website</p>
      </footer>
    </div>
  );
}

export default Layout;
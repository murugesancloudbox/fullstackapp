import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function LoginLayout() {
  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div className="card shadow p-4" style={{ width: "350px" }}>
        <h3 className="text-center mb-4">Login</h3>
        <form>
          {/* Email */}
          <div className="mb-3">
            <label className="form-label">Email address</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter email"
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
            />
          </div>

          {/* Remember Me */}
          <div className="mb-3 form-check">
            <input type="checkbox" className="form-check-input" id="remember" />
            <label className="form-check-label" htmlFor="remember">
              Remember me
            </label>
          </div>

          {/* Submit Button */}
          <div className="d-grid">
            <button type="submit" className="btn btn-primary">
              Login
            </button>
          </div>

          {/* Extra Links */}
          <p className="text-center mt-3 mb-0">
            <a href="/forgot-password" className="text-decoration-none">
              Forgot Password?
            </a>
          </p>
          <p className="text-center mt-2">
            Don’t have an account?{" "}
            <a href="/register" className="text-decoration-none">
              Sign Up
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}

export default LoginLayout;

import React, { useContext } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { storeContext } from "../Store/Store";

export default function Navbar() {
  const data = useContext(storeContext);
  const navigateTo = useNavigate();

  // optional: show a generic name or from your context if you have one
  const userName = data?.userName || "Welcome";

  function linkClass({ isActive, isPending }) {
    return isActive
      ? "nav-link active bg-danger"
      : isPending
      ? ""
      : "nav nav-link";
  }
  function linkStyle({ isActive }) {
    return { color: isActive ? "" : "white" };
  }

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("cart");
    data?.setIsLogin?.(false); // <-- flip context state so Navbar re-renders
    data?.setCart?.([]);
    navigateTo("/login", { replace: true }); // <-- use absolute path
  }

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark navo fixed-top">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/home">
            {userName}
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              {data?.isLogin ? (
                <>
                  <li className="nav-item">
                    <NavLink to="/home" className={linkClass} style={linkStyle}>
                      Home
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink to="/men" className={linkClass} style={linkStyle}>
                      Men
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink
                      to="/women"
                      className={linkClass}
                      style={linkStyle}
                    >
                      Women
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink
                      to="/jewellery"
                      className={linkClass}
                      style={linkStyle}
                    >
                      Jewellery
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink to="/cart" className={linkClass} style={linkStyle}>
                      Cart
                    </NavLink>
                  </li>
                </>
              ) : null}
            </ul>

            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              {data?.isLogin ? (
                <>
                  <li className="nav-item me-2">
                    <input
                      onChange={(e) => data?.getSearchData?.(e.target.value)}
                      className="form form-control"
                      type="text"
                      placeholder="Search..."
                    />
                  </li>

                  <li className="nav-item me-2">
                    <button
                      onClick={handleLogout}
                      className="btn btn-outline-success ms-2"
                    >
                      Log Out
                    </button>
                  </li>

                  <li className="nav-item me-2 position-relative">
                    <p className="fas fa-shopping-cart fs-1"></p>
                    <p className="position-absolute carto fs-5 bg-success">
                      {data?.cartCount ?? 0}
                    </p>
                  </li>

                  <li className="nav-item ms-2">
                    <p className="fs-5">{data?.cartPrice ?? 0}</p>
                  </li>
                </>
              ) : (
                <>
                  <li className="nav-item">
                    <NavLink
                      to="/login"
                      className={linkClass}
                      style={linkStyle}
                    >
                      Login
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink to="/" className={linkClass} style={linkStyle}>
                      SignUp
                    </NavLink>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

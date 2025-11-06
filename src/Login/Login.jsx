import React, { useContext, useState } from "react";
import axios from "axios";
import Joi from "joi";
import { useNavigate } from "react-router-dom";
import { storeContext } from "../Store/Store";

export default function Login() {
  const { setIsLogin } = useContext(storeContext); // <-- flip login state here
  const [user, setUser] = useState({ email: "", password: "" });
  const [validationErrors, setValidationErrors] = useState([]);
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigateTo = useNavigate();

  const rules = Joi.object({
    email: Joi.string()
      .email({ tlds: { allow: false } })
      .required(),
    password: Joi.string()
      .pattern(/^[A-Za-z0-9]{6,30}$/)
      .required(),
  });

  function validate() {
    const r = rules.validate(user, { abortEarly: false });
    if (r.error) {
      setValidationErrors(r.error.details);
      return false;
    }
    setValidationErrors([]);
    return true;
  }

  const showErr = (field) =>
    validationErrors
      .filter((e) => e.message.toLowerCase().includes(field.toLowerCase()))
      .map((e, i) => (
        <p key={i} className="text-danger">
          {e.message}
        </p>
      ));

  async function handleLogin(e) {
    e.preventDefault();
    setApiError("");
    if (!validate()) return;

    try {
      setLoading(true);
      const { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/signin",
        user
      );
      if (data?.message === "success") {
        localStorage.setItem("token", data.token);
        setIsLogin?.(true); // <-- tell Navbar/Store that we’re logged in
        navigateTo("/home", { replace: true });
      } else {
        setApiError(data?.message || "Login failed");
      }
    } catch (err) {
      setApiError(err?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="container" style={{ maxWidth: 520 }}>
        <h1 className="mb-4">Login</h1>
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label htmlFor="email" className="mb-1">
              Email
            </label>
            <input
              id="email"
              className="form-control"
              type="email"
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
              placeholder="you@example.com"
            />
            {showErr("email")}
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="mb-1">
              Password
            </label>
            <input
              id="password"
              className="form-control"
              type="password"
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })}
              placeholder="••••••"
            />
            {showErr("password")}
          </div>

          <button className="btn btn-info" disabled={loading}>
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        {apiError && <p className="text-danger mt-3">{apiError}</p>}
      </div>
    </div>
  );
}

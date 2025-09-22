import React, { useState } from "react";

// 🔹 Custom Input Component
const CustomInput = ({ label, type, name, value, onChange, placeholder }) => (
  <div className="mb-3">
    <label className="form-label" htmlFor={name}>
      {label}
    </label>
    <input
      type={type}
      className="form-control"
      id={name}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
    />
  </div>
);

// 🔹 Custom Button Component
const CustomButton = ({ children, type = "button", onClick, color = "primary" }) => (
  <button
    type={type}
    className={`btn btn-${color} w-100`}
    onClick={onClick}
  >
    {children}
  </button>
);

// 🔹 Custom Alert Component
const CustomAlert = ({ message, type = "danger" }) => (
  <div className={`alert alert-${type}`} role="alert">
    {message}
  </div>
);

const Login = ({ onAuthSuccess }) => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setError("Both fields are required!");
      return;
    }

    setError("");
    if (onAuthSuccess) onAuthSuccess(formData);
  };

  return (
    <div className="login-container">
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-4">
            <div className="card login-card">
              <div className="card-body">
                <div className="text-center mb-4">
                  <h4 className="login-title">Welcome Back</h4>
                  <p className="login-subtitle">Sign in to your account</p>
                </div>

                {error && <CustomAlert message={error} />}

                <form onSubmit={handleSubmit}>
                  <CustomInput
                    label="Email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                  />

                  <CustomInput
                    label="Password"
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                  />

                  <CustomButton type="submit" color="primary">
                    Login
                  </CustomButton>
                </form>
                
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

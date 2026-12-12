import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3000/api/v1/user/login", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      console.log(data.message);
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <div className="login-page">
      <span className="home-page" onClick={() => navigate("/")}>
        Back to home
      </span>
      
      <div className="login-form">
        <h1>Prepzi</h1>

        <h2>Welcome back</h2>
        <p>Log in to see your question papers and saved topics.</p>

        <div className="form-body">
          <form onSubmit={handleSubmit}>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              placeholder="At least 8 character"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button type="submit">Log in</button>
          </form>
        </div>

        <div className="auth-switch">
          New to Prepzi?
          <span onClick={() => navigate("/signup")}> Create an account</span>
        </div>
      </div>
    </div>
  );
};

export default Login;

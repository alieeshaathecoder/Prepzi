import "./Signup.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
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
      const response = await fetch(
        "http://localhost:3000/api/v1/user/register",
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify(formData),
        },
      );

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
    <div className="signup-page">
      <span className="home-page" onClick={() => navigate("/")}>Back to home</span>

      <div className="signup-form">
        <h1>Prepzi</h1>

        <h2>Create your account</h2>
        <p>Get a practice question paper on any topic in seconds.</p>

        <div className="form-body">
          <form onSubmit={handleSubmit}>

            <label htmlFor="fullName">Name</label>
            <input
              type="text"
              name="fullName"
              placeholder="Your name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />

            <label htmlFor="email">Email</label>
            <input
              type="text"
              name="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label htmlFor="password">Password</label>
            <input
              type="text"
              name="password"
              placeholder="At least 8 character"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button type="submit">Create Account</button>
          </form>
        </div>
        
        <div className="auth-switch">
          Already have an account?
          <span onClick={() => navigate("/login")}> Log in</span>
        </div>
      </div>
    </div>
  )
}


export default Signup;
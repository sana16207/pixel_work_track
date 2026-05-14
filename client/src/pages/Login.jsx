import { useState } from "react";
import useAuthStore from "../store/authStore";
import { useNavigate } from "react-router-dom";
function Login() {
  const login = useAuthStore((state) => state.login);

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await login(form);
      navigate("/dashboard");
    } catch {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="pixel-card bg-gray-900 p-8 w-[400px]"
      >
        <h1 className="pixel-font text-pink-400 text-xl mb-6">
          LOGIN HERO
        </h1>

        <input
          placeholder="Email"
          className="w-full p-3 mb-3 text-black"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-4 text-black"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button className="neon-btn w-full p-3">
          LOGIN
        </button>
      </form>
    </div>
  );
}

export default Login;
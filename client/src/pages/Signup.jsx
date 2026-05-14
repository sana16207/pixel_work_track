import { useState } from "react";
import useAuthStore from "../store/authStore";
import characters1 from "../assets/characters1.png";
import characters2 from "../assets/characters2.png";
import { useNavigate, Link } from "react-router-dom";

const characterList = [
  "Valkyrie",
  "Witch",
  "Elf",
  "Knight",
  "Robot",
  "Archer",
  "Ninja",
  "Wizard",
  "Fairy",
  "Cowgirl",
  "Chronos",
  "Aurora",
  "Sporo",
  "Neon",
  "Ka",
  "Pirate",
  "Cleopatra",
  "Oracle",
  "Clay",
  "Web-Slinger"
];

function Signup() {
  const register = useAuthStore((state) => state.register);
  const navigate = useNavigate();

  const [selectedAvatar, setSelectedAvatar] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("FORM DATA:", form);
    console.log("SELECTED HERO:", selectedAvatar);

    if (!selectedAvatar) {
      alert("Select your hero first!");
      return;
    }

    try {
      await register({
        name: form.name,
        email: form.email,
        password: form.password,
        avatar: selectedAvatar
      });

      navigate("/dashboard");

    } catch (err) {
      console.log("SIGNUP ERROR:", err.response?.data);
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <h1 className="text-center text-cyan-400 text-2xl md:text-4xl font-bold mb-8">
        SELECT YOUR HERO
      </h1>

      <div className="max-w-5xl mx-auto">
        <img
          src={characters1}
          alt="characters"
          className="w-full rounded-xl border-4 border-cyan-500 mb-6"
        />

        <img
          src={characters2}
          alt="characters"
          className="w-full rounded-xl border-4 border-pink-500 mb-8"
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {characterList.map((char) => (
            <button
              key={char}
              type="button"
              onClick={() => setSelectedAvatar(char)}
              className={`p-3 border-4 font-bold transition ${
                selectedAvatar === char
                  ? "border-cyan-400 bg-cyan-900"
                  : "border-white bg-gray-800"
              }`}
            >
              {char}
            </button>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-gray-900 p-8 border-4 border-pink-500"
        >
          <h2 className="text-pink-400 text-2xl font-bold mb-6">
            CREATE ACCOUNT
          </h2>

          <input
            type="text"
            placeholder="Name"
            required
            value={form.name}
            className="w-full p-3 mb-4 text-black"
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            type="email"
            placeholder="Email"
            required
            value={form.email}
            className="w-full p-3 mb-4 text-black"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password"
            required
            value={form.password}
            className="w-full p-3 mb-4 text-black"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <p className="mb-4">
            Selected Hero:{" "}
            <span className="text-cyan-400 font-bold">
              {selectedAvatar || "None"}
            </span>
          </p>

          <button
            type="submit"
            className="w-full p-4 bg-cyan-500 text-black font-bold rounded"
          >
            CREATE HERO
          </button>

          <p className="mt-4 text-center">
            Already have an account?{" "}
            <Link to="/login" className="text-pink-400">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signup;
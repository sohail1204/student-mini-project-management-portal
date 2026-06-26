import { useState } from "react";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {
    if (username.trim() && password.trim()) {
      onLogin();
    } else {
      alert("Enter Username and Password");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-blue-100">
      <div className="bg-white w-96 p-8 rounded-xl shadow-xl">

        <h1 className="text-3xl font-bold text-center text-blue-700 mb-2">
          Student Portal
        </h1>

        <p className="text-center text-gray-500 mb-6">
          Login to continue
        </p>

        <input
          className="w-full border rounded-lg p-3 mb-4"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          className="w-full border rounded-lg p-3 mb-6"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={login}
          className="w-full bg-blue-700 text-white py-3 rounded-lg"
        >
          Login
        </button>


      </div>
    </div>
  );
}

export default Login;
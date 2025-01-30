import { useState } from "react";
import { useAuth } from "../context/authContext";

function Login() {
  const { login, user } = useAuth();
  const [username, setUsername] = useState("");

  const handleLogin = () => {
    if (username.trim()) {
      login(username);
    }
  };

  if (user) {
    return <p>Artıq daxil olmusunuz!</p>;
  }

  return (
    <div className="login">
      <h1>LOGİN</h1>
      <input
        type="text"
        placeholder="İstifadəçi adı"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button className="btn" onClick={handleLogin}>Giriş</button>
    </div>
  );
}

export default Login;

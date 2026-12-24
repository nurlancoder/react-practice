import { useAuth } from "../context/authContext";

function Profile() {
  const { user, logout } = useAuth();

  if (!user) {
    return <p>Giriş etməmisiniz.</p>;
  }

  return (
    <div className="profile">
      <h1>Profil</h1>
      <p>İstifadəçi: {user.name}</p>
      <button className="btn" onClick={logout}>Çıxış</button>
    </div>
  );
}

export default Profile;

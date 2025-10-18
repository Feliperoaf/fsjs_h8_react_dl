import { useEffect, useState, useContext } from "react";
import { UserTokenContext } from "../store/UserContext";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [user, setUser] = useState(null);
  const { logout, getProfile } = useContext(UserTokenContext);
  const navigate = useNavigate();

  useEffect(() => {
  const fetchUser = async () => {
    const profile = await getProfile();
    if (profile) {
      setUser(profile);
    }
  };
  fetchUser();
}, [getProfile]);

  if (!user) {
    return (
      <div className="flex items-center justify-center">
        <p className="text-gray-600 m-10">Debes Iniciar Sesión</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto m-12 p-6 bg-white rounded-xl shadow">
      <div className="flex items-center gap-4">
        <img
          src="src/assets/User.png"
          alt="Img usuario"
          className="w-20 h-20 rounded-full object-cover shadow"
        />
        <div>
          <p className="text-gray-700">
            Email: <span className="font-mono">{user.email}</span>
          </p>
        </div>
      </div>

      <button
        className="mt-6 bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg cursor-pointer"
        onClick={() => {
          logout();
          navigate("/", { replace: true });
        }}
      >
        Cerrar sesión
      </button>
    </div>
  );
};

export default Profile;

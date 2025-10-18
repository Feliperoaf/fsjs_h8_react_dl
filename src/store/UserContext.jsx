import { createContext, useState, useContext } from "react";
import axios from "axios";

const UserTokenContext = createContext();

export default function UserTokenProvider({ children }) {
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
    confirm: "",
  });

  const [loggeado, setLoggeado] = useState()

  //login
  async function login(email, password) {
    try {
      const URL = "http://localhost:3000/api/auth/login";
      const payload = { email, password };
      const user = await axios.post(URL, payload);
      localStorage.setItem("token", user.data.token);
      setLoggeado(true)
    } catch (error) {
      console.error(error);
    }
  }
  //register
  async function register(email, password) {
    try {
      const URL = "http://localhost:3000/api/auth/register";
      const payload = { email, password };
      const user = await axios.post(URL, payload);
      localStorage.setItem("token", user.data.token);
    } catch (error) {
      console.error(error);
    }
  }
  //logout
  function logout() {
    localStorage.removeItem("token");
    setLoggeado(false)
    setCredentials({ email: "", password: "", confirm: "" });
  }

  //profile 
  async function getProfile() {
  const token = localStorage.getItem("token");
  if (!token) return null;
  try {
    const res = await axios.get("http://localhost:3000/api/auth/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  } catch (error) {
    console.error(error);
    return null;
  }
}

  const value = { credentials, setCredentials, login, logout, register, loggeado, getProfile };

  return (
    <UserTokenContext.Provider value={value}>
      {children}
    </UserTokenContext.Provider>
  );
}

export { UserTokenContext };

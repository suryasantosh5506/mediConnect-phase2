import React, { useState } from "react";
import AuthContext from "./AuthContext";

const AuthContextProvider = ({ children }) => {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null,
  );

  const [jwtToken, setJwtToken] = useState(localStorage.getItem("token") || "");

  const login = (userData, token) => {
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", token);

    setUser(userData);
    setJwtToken(token);
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    setUser(null);
    setJwtToken("");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        jwtToken,
        login,
        logout,
        isLoggedIn: jwtToken !== "",
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;

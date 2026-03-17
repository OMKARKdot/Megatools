import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("megatools_user");
    if (stored) {
      setUser(JSON.parse(stored));
    }
  }, []);

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem("megatools_users") || "[]");
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) return { success: false, message: "Invalid email or password" };
    const userData = { email: found.email, name: found.name };
    localStorage.setItem("megatools_user", JSON.stringify(userData));
    setUser(userData);
    return { success: true };
  };

  const signup = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem("megatools_users") || "[]");
    if (users.find((u) => u.email === email)) {
      return { success: false, message: "An account with this email already exists" };
    }
    users.push({ name, email, password });
    localStorage.setItem("megatools_users", JSON.stringify(users));
    const userData = { email, name };
    localStorage.setItem("megatools_user", JSON.stringify(userData));
    setUser(userData);
    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem("megatools_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

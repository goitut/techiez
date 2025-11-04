import React, { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    const login = (callback) => {
        setUser({ username: "goi", email: "goi@gmail.com"});
        if (callback) callback();
    }


    const logout = (callback) => {
        setUser(null);
        if (callback) callback();
    }

    const value = {user, login, logout };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
};


export function useAuth() {
  return useContext(AuthContext)
}
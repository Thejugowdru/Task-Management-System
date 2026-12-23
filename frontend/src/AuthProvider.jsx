import React, {
  createContext,
  useCallback,
  useEffect,
  useState,
} from "react";
import axiosInstance from "./axiosInterceptor";

const AuthContext = createContext(null);

const readStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
};

const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => Boolean(localStorage.getItem("accessToken"))
  );
  const [user, setUser] = useState(readStoredUser);

  const updateUser = useCallback((updatedUser) => {
    if (!updatedUser) return;
    setUser((currentUser) => {
      const nextUser = { ...(currentUser || {}), ...updatedUser };
      localStorage.setItem("user", JSON.stringify(nextUser));
      return nextUser;
    });
  }, []);

  const refreshProfile = useCallback(async () => {
    if (!localStorage.getItem("accessToken")) {
      setUser(null);
      localStorage.removeItem("user");
      return null;
    }

    try {
      const { data } = await axiosInstance.get("accounts/profile/");
      updateUser(data?.user || data);
      return data?.user || data;
    } catch (error) {
      console.error(
        "Unable to refresh profile:",
        error.response?.data || error.message
      );
      return null;
    }
  }, [updateUser]);

  useEffect(() => {
    if (isLoggedIn) {
      refreshProfile();
    } else {
      setUser(null);
    }
  }, [isLoggedIn, refreshProfile]);

  const logoutUser = useCallback(() => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
    setUser(null);
    setIsLoggedIn(false);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        setIsLoggedIn,
        user,
        setUser,
        updateUser,
        refreshProfile,
        logoutUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
export { AuthContext };

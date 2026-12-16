import { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';

const AuthContext = createContext();
const API_URL = 'http://localhost:3000/users';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // When the app opens, check whether a user ID was saved previously.
  useEffect(() => {
    fetchCurrentUser();
  }, []);

  async function fetchCurrentUser() {
    const savedId = localStorage.getItem('user.id');

    if (!savedId) {
      setUser(null);
      setIsLoading(false);
      return;
    }

    try {
      const response = await axios.get(`${API_URL}/${savedId}`);
      setUser(response.data);
    } catch (error) {
      localStorage.removeItem('user.id');
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }

  async function checkUsername(username) {
    const response = await axios.get(API_URL, {
      params: { username: username.trim() },
    });
    return response.data.length > 0;
  }

  async function register(userData) {
    if (await checkUsername(userData.username)) {
      throw new Error('That username is already taken.');
    }

    const emailResponse = await axios.get(API_URL, {
      params: { email: userData.email.trim().toLowerCase() },
    });

    if (emailResponse.data.length > 0) {
      throw new Error('An account with this email already exists.');
    }

    const response = await axios.post(API_URL, {
      username: userData.username.trim(),
      email: userData.email.trim().toLowerCase(),
      password: userData.password,
      fullName: userData.fullName.trim(),
      createdAt: new Date().toISOString(),
    });

    localStorage.setItem('user.id', String(response.data.id));
    setUser(response.data);
    return response.data;
  }

  async function login({ email, password }) {
    const response = await axios.get(API_URL, {
      params: { email: email.trim().toLowerCase() },
    });

    const foundUser = response.data.find((item) => item.password === password);

    if (!foundUser) {
      throw new Error('Email or password is incorrect.');
    }

    localStorage.setItem('user.id', String(foundUser.id));
    setUser(foundUser);
    return foundUser;
  }

  function logout() {
    localStorage.removeItem('user.id');
    setUser(null);
  }

  function isAuthenticated() {
    return user !== null;
  }

  return (
    <AuthContext.Provider
      value={{ user, isLoading, login, register, logout, isAuthenticated, fetchCurrentUser, checkUsername }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

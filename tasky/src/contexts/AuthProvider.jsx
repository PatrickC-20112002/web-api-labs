import { useState, useEffect, useCallback } from 'react';
import { jwtDecode } from 'jwt-decode';
import AuthContext from './authContext';
import { login } from '../api/tasky-api';

const isTokenValid = (token) => {
  try {
    const decoded = jwtDecode(token);

    return (
      typeof decoded.exp === 'number' &&
      decoded.exp * 1000 > Date.now()
    );
  } catch {
    return false;
  }
};

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
        const storedUser = sessionStorage.getItem('taskyUser');

        if (!storedUser) {
        return null;
        }

        const parsedUser = JSON.parse(storedUser);

        if (
          typeof parsedUser?.username !== 'string' ||
          typeof parsedUser?.token !== 'string' ||
          !isTokenValid(parsedUser.token)
        ) {
          return null;
        }

        return parsedUser;
    } catch {
        return null;
    }
  });

  useEffect(() => {
    if (!user) {
        sessionStorage.removeItem('taskyUser');
        return;
    }

    const decoded = jwtDecode(user.token);
    const remainingTime = decoded.exp * 1000 - Date.now();

    const timeout = setTimeout(() => {
        sessionStorage.removeItem('taskyUser');
        setUser(null);
    }, Math.max(0, remainingTime));

    return () => clearTimeout(timeout);
  }, [user]);

  const authenticate = async (username, password) => {
    const data = await login(username, password);

    if (!isTokenValid(data.token)) {
      throw new Error('Invalid or expired authentication token');
    }

    const authenticatedUser = {
    username: data.username,
    token: data.token
    };

    sessionStorage.setItem(
    'taskyUser',
    JSON.stringify(authenticatedUser)
    );

    setUser(authenticatedUser);
  };

  const signout = useCallback(() => {
    sessionStorage.removeItem('taskyUser');
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user?.token),
        authenticate,
        signout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
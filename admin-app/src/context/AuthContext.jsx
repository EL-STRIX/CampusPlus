import { useState } from 'react';
import PropTypes from 'prop-types';
import { loginAdmin, logoutAdmin, changeAdminPassword } from '../api/admin';
import { AuthContext } from './authContextInstance';

function readStoredSession() {
  const savedToken = localStorage.getItem('campusplus_admin_token');
  const savedUser = localStorage.getItem('campusplus_admin_user');
  if (!savedToken || !savedUser) {
    return { token: null, user: null };
  }
  try {
    return { token: savedToken, user: JSON.parse(savedUser) };
  } catch {
    localStorage.removeItem('campusplus_admin_token');
    localStorage.removeItem('campusplus_admin_user');
    return { token: null, user: null };
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(readStoredSession);

  const login = async (username, password) => {
    const result = await loginAdmin(username, password);
    const newToken = result?.token;
    const newUser = result?.admin;
    if (!newToken || !newUser) {
      throw new Error('Invalid login response from server.');
    }

    localStorage.setItem('campusplus_admin_token', newToken);
    localStorage.setItem('campusplus_admin_user', JSON.stringify(newUser));

    setSession({ token: newToken, user: newUser });
    return result;
  };

  const logout = async () => {
    await logoutAdmin();
    localStorage.removeItem('campusplus_admin_token');
    localStorage.removeItem('campusplus_admin_user');
    setSession({ token: null, user: null });
  };

  const changePassword = async (currentPassword, newPassword) => {
    return await changeAdminPassword(currentPassword, newPassword);
  };

  const value = {
    token: session.token,
    user: session.user,
    isAuthenticated: Boolean(session.token && session.user),
    login,
    logout,
    changePassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

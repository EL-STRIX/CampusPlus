import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { getFullImageUrl } from '../api/client';
import { AuthProvider } from '../context/AuthContext';
import LoginPage from '../pages/LoginPage';

function DestinationEcho() {
  const loc = useLocation();
  return <div data-testid="dest">{`${loc.pathname}${loc.search}`}</div>;
}

describe('getFullImageUrl and Auth session handling', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('normalizes relative and absolute photo URLs cleanly', () => {
    expect(getFullImageUrl('')).toBe('');
    expect(getFullImageUrl(null)).toBe('');
    expect(getFullImageUrl('https://cdn.campus.edu/img.jpg')).toBe('https://cdn.campus.edu/img.jpg');
    expect(getFullImageUrl('uploads/photo.jpg')).toBe('http://localhost:5000/uploads/photo.jpg');
    expect(getFullImageUrl('/uploads/photo.jpg')).toBe('http://localhost:5000/uploads/photo.jpg');
  });

  it('clears corrupt user JSON from localStorage instead of leaving orphaned token', () => {
    localStorage.setItem('campusplus_admin_token', 'jwt-token');
    localStorage.setItem('campusplus_admin_user', '{corrupt-json');

    render(
      <AuthProvider>
        <MemoryRouter initialEntries={['/login']}>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
          </Routes>
        </MemoryRouter>
      </AuthProvider>
    );

    expect(screen.getByRole('button', { name: 'Sign in to console' })).toBeInTheDocument();
    expect(localStorage.getItem('campusplus_admin_token')).toBeNull();
    expect(localStorage.getItem('campusplus_admin_user')).toBeNull();
  });

  it('redirects already-authenticated admins to saved pathname and search params', () => {
    localStorage.setItem('campusplus_admin_token', 'valid-token');
    localStorage.setItem('campusplus_admin_user', JSON.stringify({ username: 'admin' }));

    render(
      <AuthProvider>
        <MemoryRouter
          initialEntries={[
            {
              pathname: '/login',
              state: { from: { pathname: '/reports', search: '?status=open&page=2' } },
            },
          ]}
        >
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/reports" element={<DestinationEcho />} />
          </Routes>
        </MemoryRouter>
      </AuthProvider>
    );

    expect(screen.getByTestId('dest')).toHaveTextContent('/reports?status=open&page=2');
  });
});

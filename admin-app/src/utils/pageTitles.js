export function getAdminPageTitle(path) {
  if (path === '/') return 'Dashboard';
  if (path.startsWith('/reports/') && path !== '/reports/needs-review') return 'Report details';
  if (path.startsWith('/reports')) return 'All reports';
  if (path.startsWith('/needs-review')) return 'Needs review';
  if (path.startsWith('/profile')) return 'Admin profile';
  return 'Page not found';
}

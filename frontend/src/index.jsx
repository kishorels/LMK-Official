if (location.pathname === '/kishore' || location.pathname === '/kishore/') {
  void import('./kishore/main');
} else {
  void import('./site');
}

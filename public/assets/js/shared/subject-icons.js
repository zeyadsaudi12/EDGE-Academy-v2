(function () {
  const paths = {
    'fa-code':'<path d="m8 6-6 6 6 6m8-12 6 6-6 6"/>',
    'fa-laptop-code':'<path d="M4 4h16v13H4zM2 20h20M9 8l-3 3 3 3m6-6 3 3-3 3"/>',
    'fa-calculator':'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M7 6h10M8 11h2m4 0h2m-8 5h2m4 0h2"/>',
    'fa-language':'<path d="M2 5h13M8 2v3m4 0c-1 6-5 10-10 13m3-9c2 4 5 7 9 9m1 3 4-12 4 12m-7-4h6"/>',
    'fa-flask':'<path d="M9 3h6m-5 0v7L4 19a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3M7 16h10"/>',
    'fa-vials':'<path d="M9 3h6m-5 0v7L4 19a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3M7 16h10"/>',
    'fa-atom':'<ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1"/>'
  };
  const fallback = '<path d="M12 5c-3-2-7-2-10-1v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-3-1-7-1-10 1zm0 0v15"/>';
  window.EdgeSubjectIcons = { svg: name => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (paths[name] || fallback) + '</svg>' };
})();

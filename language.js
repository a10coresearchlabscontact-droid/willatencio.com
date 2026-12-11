const picker = document.querySelector('.language-picker');
if (picker) {
  picker.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    try { localStorage.setItem('a10-language', link.hreflang); } catch {}
    if (location.hash && document.querySelector(location.hash.replace(/[^#a-zA-Z0-9_-]/g,''))) link.hash = location.hash;
  }));
  document.addEventListener('click', e => { if (!picker.contains(e.target)) picker.open = false; });
  picker.addEventListener('keydown', e => { if (e.key === 'Escape') { picker.open = false; picker.querySelector('summary').focus(); } });
}

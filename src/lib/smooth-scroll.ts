export function attachSmoothScroll() {
  function onClick(e: MouseEvent) {
    const target = e.target as HTMLElement | null;
    const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
    if (!anchor) return;
    const id = anchor.getAttribute('href')?.slice(1);
    if (!id) return;
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    window.scrollTo({ top: el.offsetTop - 20, behavior: 'smooth' });
  }
  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}

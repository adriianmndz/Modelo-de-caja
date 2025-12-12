const nav = document.getElementById('menu');
    const group = document.getElementById('group');
    const sentinel = document.getElementById('menu-sentinel');

    sentinel.style.height = '120px';

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry.isIntersecting) {
          if (!nav.classList.contains('fixed')) {
            nav.classList.add('fixed');
            document.body.classList.add('fixed-sidebar');
          }
        } else {
          if (nav.classList.contains('fixed')) {
            nav.classList.remove('fixed');
            document.body.classList.remove('fixed-sidebar');
          }
        }
      },
      {
        threshold: 0,
        rootMargin: '0px 0px -1px 0px',
      }
    );

    observer.observe(sentinel);

function scrollToPosition(px) {
  window.scrollTo({
    top: px,
    behavior: 'smooth'
  });
}
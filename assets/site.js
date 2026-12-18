/* Safety Pro — shared UI behaviour */
document.addEventListener('DOMContentLoaded', function () {

  /* Navbar shadow on scroll */
  var nav = document.querySelector('nav');
  if (nav) {
    nav.id = nav.id || 'mainNav';
    var onScroll = function () {
      nav.classList.toggle('nav-scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* Scroll-reveal for cards / media blocks */
  var revealSelectors = [
    '.card-hover',
    '.service-card',
    '.team-card',
    '.contact-card',
    '.product-card',
    'section .hover\\:shadow-2xl',
    'section .hover\\:shadow-xl'
  ];
  var targets = document.querySelectorAll(revealSelectors.join(','));
  targets.forEach(function (el) {
    el.classList.add('reveal');
  });

  if ('IntersectionObserver' in window && targets.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add('visible'); });
  }

  /* Image zoom wrapper for inline content images */
  document.querySelectorAll('section img.rounded-2xl, section img.rounded-3xl').forEach(function (img) {
    var wrap = img.parentElement;
    if (wrap && !wrap.classList.contains('img-zoom')) {
      wrap.classList.add('img-zoom');
    }
  });
});

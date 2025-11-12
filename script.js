document.addEventListener("DOMContentLoaded", () => {


  /* ===== Task 9: Image Lazy Loading (IntersectionObserver + fallback) ===== */
  function initLazyLoading() {
    const lazyImages = Array.from(document.querySelectorAll('img.lazy'));

    if ('IntersectionObserver' in window) {
      const imgObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            const dataSrc = img.getAttribute('data-src');
            if (dataSrc) {
              img.src = dataSrc;
              const dataSrcset = img.getAttribute('data-srcset');
              if (dataSrcset) img.setAttribute('srcset', dataSrcset);
            }
            img.addEventListener('load', function onLoad() {
              img.classList.add('lazy-loaded');
              img.removeEventListener('load', onLoad);
            });
            observer.unobserve(img);
          }
        });
      }, {
        root: null,
        rootMargin: '200px 0px',
        threshold: 0.01
      });

      lazyImages.forEach(img => imgObserver.observe(img));
    } else {
      // fallback
      let active = false;
      const lazyLoadFallback = function() {
        if (active) return;
        active = true;
        setTimeout(function() {
          for (let i = lazyImages.length - 1; i >= 0; i--) {
            const img = lazyImages[i];
            const rect = img.getBoundingClientRect();
            if ((rect.top - window.innerHeight) < 200 && rect.bottom > -200) {
              const dataSrc = img.getAttribute('data-src');
              if (dataSrc) {
                img.src = dataSrc;
                const dataSrcset = img.getAttribute('data-srcset');
                if (dataSrcset) img.setAttribute('srcset', dataSrcset);
              }
              img.addEventListener('load', function onLoad() {
                img.classList.add('lazy-loaded');
                img.removeEventListener('load', onLoad);
              });
              lazyImages.splice(i, 1);
            }
          }
          active = false;
          if (lazyImages.length === 0) {
            window.removeEventListener('scroll', lazyLoadFallback);
            window.removeEventListener('resize', lazyLoadFallback);
            window.removeEventListener('orientationchange', lazyLoadFallback);
          }
        }, 200);
      };

      window.addEventListener('scroll', lazyLoadFallback);
      window.addEventListener('resize', lazyLoadFallback);
      window.addEventListener('orientationchange', lazyLoadFallback);
      lazyLoadFallback();
    }
  }

  try { initLazyLoading(); } catch (err) { console.error('Lazy init failed', err); }
});
$(document).ready(function(){
  console.log("jQuery is ready!");

  // Scroll Progress Bar
  $(window).on("scroll", function(){
    let scrollTop = $(window).scrollTop();
    let docHeight = $(document).height() - $(window).height();
    let scrollPercent = (scrollTop / docHeight) * 100;
    $("#scrollProgress").css("width", scrollPercent + "%");
  });
});



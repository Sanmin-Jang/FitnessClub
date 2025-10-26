document.addEventListener("DOMContentLoaded", () => {

  const colors = [
    ["#000000", "#111111"],
    ["#111111", "#550000"],
    ["#000000", "#440000"],
    ["#222222", "#880000"]
  ];


  const changeBackground = () => {
    const random = colors[Math.floor(Math.random() * colors.length)];

    document.body.style.transition = "background 2s ease";
    document.body.style.background = `linear-gradient(135deg, ${random[0]}, ${random[1]})`;
// ANIMATION
    const cards = document.querySelectorAll(".card");
    cards.forEach((card, i) => {
      card.style.transition = "transform 0.6s ease";
      card.style.transform = "scale(1.1)";
      setTimeout(() => {
        card.style.transform = "scale(1)";
      }, 600 + i * 100);
    });
  };

  const button = document.createElement("button");
  button.textContent = "Change Background";
  button.classList.add("btn", "btn-danger", "btn-sm");
  Object.assign(button.style, {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    zIndex: "9999",
    borderRadius: "8px",
    width: "auto",
    alignSelf: "flex-start",
    padding: "8px 14px"
  });

  document.body.appendChild(button);

  button.addEventListener("click", changeBackground);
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



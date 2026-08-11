(function () {
  "use strict";

  // ---- scroll reveal ----
  var revealEls = document.querySelectorAll("[data-reveal]");
  var revealAll = function () {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  };

  try {
    if ("IntersectionObserver" in window && revealEls.length) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.18, rootMargin: "0px 0px -60px 0px" }
      );
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealAll();
    }
  } catch (err) {
    revealAll();
  }

  // safety net: never leave photos permanently invisible, even if the
  // observer above fails silently on an older browser
  setTimeout(revealAll, 2000);

  // ---- music toggle ----
  var audio = document.getElementById("bg-audio");
  var musicBtn = document.getElementById("music-toggle");
  if (audio && musicBtn) {
    var playing = false;

    var setState = function (isPlaying) {
      playing = isPlaying;
      musicBtn.classList.toggle("is-playing", playing);
      musicBtn.setAttribute("aria-pressed", String(playing));
      musicBtn.querySelector(".music-label").textContent = playing ? "Musik menyala" : "Putar musik";
    };

    musicBtn.addEventListener("click", function () {
      if (playing) {
        audio.pause();
        setState(false);
      } else {
        audio.play().then(function () { setState(true); }).catch(function () { setState(false); });
      }
    });

    audio.addEventListener("ended", function () { setState(false); });
  }

  // ---- lightbox ----
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var photos = document.querySelectorAll(".photo img");

  function openLightbox(src, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
    lightboxImg.src = "";
  }

  photos.forEach(function (img) {
    img.addEventListener("click", function () { openLightbox(img.src, img.alt); });
  });
  if (lightbox) {
    lightbox.addEventListener("click", closeLightbox);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeLightbox();
    });
  }
})();

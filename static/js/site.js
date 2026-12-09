(function () {
      var menuButton = document.querySelector(".menu-toggle");
      var navigation = document.getElementById("primary-navigation");
      var year = document.getElementById("current-year");

      menuButton.addEventListener("click", function () {
        var isExpanded = menuButton.getAttribute("aria-expanded") === "true";
        menuButton.setAttribute("aria-expanded", String(!isExpanded));
        menuButton.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
        navigation.classList.toggle("is-open", !isExpanded);
      });

      year.textContent = new Date().getFullYear();

      var slides = document.querySelectorAll(".hero-slide");
      if (slides.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        var currentIndex = 0;

        window.setInterval(function () {
          var currentSlide = slides[currentIndex];
          currentIndex = (currentIndex + 1) % slides.length;
          var nextSlide = slides[currentIndex];

          currentSlide.classList.remove("is-active");
          currentSlide.classList.add("is-leaving");
          nextSlide.classList.add("is-active");

          window.setTimeout(function () {
            currentSlide.classList.remove("is-leaving");
          }, 1400);
        }, 6000);
      }
    }());

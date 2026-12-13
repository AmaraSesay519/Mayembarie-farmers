(function () {
  var menuButton = document.querySelector(".menu-toggle");
  var navigation = document.getElementById("primary-navigation");
  var year = document.getElementById("current-year");
  var search = document.getElementById("crop-search");
  var cropLinks = document.querySelectorAll(".directory-link");
  var emptyMessage = document.getElementById("directory-empty");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
      var isExpanded = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isExpanded));
      menuButton.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
      navigation.classList.toggle("is-open", !isExpanded);
    });
  }

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  if (search && cropLinks.length && emptyMessage) {
    search.addEventListener("input", function () {
      var query = search.value.trim().toLocaleLowerCase();
      var visibleCount = 0;

      cropLinks.forEach(function (link) {
        var matches = link.textContent.trim().toLocaleLowerCase().indexOf(query) !== -1;
        link.hidden = !matches;
        if (matches) {
          visibleCount += 1;
        }
      });

      emptyMessage.hidden = visibleCount > 0;
    });
  }
}());

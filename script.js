
document.addEventListener("DOMContentLoaded", () => {
  const loader = document.getElementById("loader");
  const pages = document.querySelectorAll(".page");
  const navLinks = document.querySelectorAll(".nav-link");
  const pageLinks = document.querySelectorAll("[data-page]");
  const navigation = document.getElementById("navigation");
  const menuToggle = document.getElementById("menuToggle");

  function showPage(pageId) {
    const targetPage = document.getElementById(pageId);

    if (!targetPage || !targetPage.classList.contains("page")) {
      pageId = "home";
    }

    pages.forEach((page) => {
      page.classList.toggle("active", page.id === pageId);
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.page === pageId);
    });

    navigation.classList.remove("open");

    if (window.location.hash !== `#${pageId}`) {
      history.pushState(null, "", `#${pageId}`);
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  pageLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const pageId = link.dataset.page;

      if (pageId) {
        event.preventDefault();
        showPage(pageId);
      }
    });
  });

  menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("open");
  });

  window.addEventListener("popstate", () => {
    const pageId = window.location.hash.replace("#", "") || "home";
    showPage(pageId);
  });

  const initialPage = window.location.hash.replace("#", "") || "home";
  showPage(initialPage);

  // Keep the opening animation visible for at least 5 seconds.
  const minimumLoadingTime = 3500;
  const startTime = Date.now();

  function hideLoader() {
    const elapsedTime = Date.now() - startTime;
    const remainingTime = Math.max(0, minimumLoadingTime - elapsedTime);

    setTimeout(() => {
      loader.classList.add("hide");
    }, remainingTime);
  }

  if (document.readyState === "complete") {
    hideLoader();
  } else {
    window.addEventListener("load", hideLoader, { once: true });
  }
});

/** @format */

// Make navbar sticky when user scrolls down
window.onscroll = function () {
  const programHeader = document.querySelector("#program-header");
  const navBar = document.querySelector("#nav-bar");
  const navBarLogoContainer = document.getElementById("nav-bar-logo-container");
  const mainPageContent = document.getElementById("main-page-content");
  const afterHeader = document.querySelector(".after-header");

  if (!programHeader || !navBar || !navBarLogoContainer || !mainPageContent || !afterHeader) {
    return;
  }

  let programHeaderBottom = programHeader.getBoundingClientRect().bottom;

  if (programHeaderBottom < 0) {
    navBar.classList.add("sticky");
    navBarLogoContainer.style.display = "block";
    mainPageContent.style.paddingTop = "calc(var(--cw) * 7.5)";
    afterHeader.style.background =
      "linear-gradient(to bottom, rgba(255, 255, 255, 0.8) 0px, rgba(255, 255, 255, 0.6) 15vw, rgba(255, 255, 255, 0.3) 30vw, rgba(255, 255, 255, 0) 50vw)";
  } else {
    navBar.classList.remove("sticky");
    navBarLogoContainer.style.display = "none";
    mainPageContent.style.paddingTop = "0";
    afterHeader.style.background =
      "linear-gradient(to bottom, rgba(255, 255, 255, 0.8) 0px, rgba(255, 255, 255, 0.6) 10vw, rgba(255, 255, 255, 0.3) 20vw, rgba(255, 255, 255, 0) 40vw)";
  }
};

document.addEventListener("DOMContentLoaded", function () {
  // Slow zoom-in effect for any image tagged with class="zoom-image" (the
  // image should sit inside a container with overflow: hidden, like
  // #logo-container). No image uses it right now - add the class to an <img>
  // (e.g. the Beau Jest poster) to turn it back on.
  var zoomImages = document.querySelectorAll(".zoom-image");
  for (var z = 0; z < zoomImages.length; z++) {
    zoomImages[z].classList.add("zoom-in");
  }

  // Photo slideshow (home page only). The slide order is shuffled fresh on
  // every page load, so it varies from visit to visit.
  var slides = Array.from(document.querySelectorAll(".photo"));
  for (var s = slides.length - 1; s > 0; s--) {
    var randomIndex = Math.floor(Math.random() * (s + 1));
    var temp = slides[s];
    slides[s] = slides[randomIndex];
    slides[randomIndex] = temp;
  }
  if (slides.length > 0) {
    var currentSlide = 0;
    // Set the initial opacity of all slides to 0 except for the first one
    for (var i = 1; i < slides.length; i++) {
      slides[i].style.opacity = 0;
    }
    function nextSlide() {
      // Fade out the current slide
      slides[currentSlide].style.opacity = 0;
      // Move to the next slide
      currentSlide = (currentSlide + 1) % slides.length;
      // Fade in the next slide
      slides[currentSlide].style.opacity = 1;
    }
    // Start the slideshow
    setInterval(nextSlide, 4500);
  }
});

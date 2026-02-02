import { Parallax } from "/ourstory/module/js/parallax.js";

(function () {
  const parallaxContents = document.querySelectorAll(".c-parallax-translate-y");
  const breakPoint = 751;
  parallaxContents.forEach((parallaxContent) => {
    new Parallax(parallaxContent, breakPoint);
  });
})();

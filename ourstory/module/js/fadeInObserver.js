export const fadeInObserver = (threshold=0.5,rootMargin="0px") => {
  const fadeIn = document.querySelectorAll(".fade-in");
  function callback(entries, observer) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  }
  const options = {
    threshold: threshold,
    rootMargin: rootMargin,
  };
  const observer = new IntersectionObserver(callback, options);
  fadeIn.forEach((item) => {
    observer.observe(item); //監視対象
  });
}
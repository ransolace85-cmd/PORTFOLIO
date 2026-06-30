const typewriter = document.querySelector(".typewriter");

if (typewriter) {
  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          typewriter.style.animationPlayState = "running";

          // stop observing after animation starts
          observer.unobserve(typewriter);
        }
      });
    },
    {
      threshold: 0.5,
    },
  );

  observer.observe(typewriter);
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
      }
    })
  },
  { threshold: 0.18 },
)

document
  .querySelectorAll('.story-card, .timeline-card, .repo-card, .artifact-card, .section-heading, .hero-panel')
  .forEach((element) => {
    element.classList.add('reveal')
    observer.observe(element)
  })

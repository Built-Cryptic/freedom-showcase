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
  .querySelectorAll('.hero__card, .metric-card, .panel, .timeline-card, .repo-card, .artifact-card, .note-card')
  .forEach((element) => {
    element.classList.add('reveal')
    observer.observe(element)
  })

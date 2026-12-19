const services = [
  ['⌘', '01', 'Web Development', 'Performant, accessible websites and platforms that make your business easy to find and easy to use.'],
  ['✦', '02', 'Mobile App Development', 'Thoughtful cross-platform mobile experiences that turn useful ideas into everyday tools.'],
  ['⌁', '03', 'IT Support & Consulting', 'Practical technology guidance, reliable infrastructure and a partner who speaks human.'],
  ['◈', '04', 'UI/UX Design', 'Clear interfaces and purposeful journeys that help your customers do more with less friction.'],
]

const projects = [
  ['Lecture Attendance System', 'Education / Custom software', 'A real-time attendance platform helping lecturers and students stay accountable across campus.', ['PHP', 'MySQL', 'JavaScript'], 'attend.png?auto=format&fit=crop&w=1000&q=80'],
  ['Mawa Market', 'E-commerce / Web', 'A friendly online storefront that helps local makers reach more customers in Uganda.', ['JavaScript', 'Node.js', 'Tailwind'], 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=80'],
  ['Kasese Connect', 'Civic tech / Platform', 'A simple, trusted directory connecting communities with essential local services.', ['React', 'Figma', 'MySQL'], 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=80'],
  ['Org Analytics', 'Business Management System / Business', 'A business performance monitoring system for tracking the longitivity and business operations.', ['PHP', 'MySQL', 'Python', 'JavaScript'], 'analy.png?auto=format&fit=crop&w=1000&q=80'],
  ['School Website', 'Education / Web', 'A symbol school website that gives detailed precise school information ( school updates / events).', ['JavaScript', 'Node.js'], 'mali.png?auto=format&fit=crop&w=1000&q=80'],
  ['Coding Code', 'Web Application / Platform', 'A web-based mobile platform for learning and gaining hands-on coding and programming skills.', ['Java', 'Figma', 'Pyhton'], 'que.png?auto=format&fit=crop&w=1000&q=80'],
  ['FarmFlow', 'Agritech / Mobile', 'A mobile-first inventory and sales companion for growing agricultural businesses.', ['Flutter', 'Python', 'Firebase'], 'https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?auto=format&fit=crop&w=1000&q=80'],
  ['Mirembe Clinic', 'Healthcare / Identity', 'A calm digital identity and booking experience designed around patient confidence.', ['Figma', 'JavaScript', 'PHP'], 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80'],
  ['SafeStack Audit', 'Security / Consulting', 'A practical security baseline that gives a growing team visibility and peace of mind.', ['Python', 'Node.js', 'Git'], 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1000&q=80'],
]

const navItems = ['About', 'Services', 'Projects', 'Skills', 'Testimonials', 'Contact']
const skills = ['React', 'PHP', 'Node.js', 'JavaScript', 'Python', 'Flutter', 'MySQL', 'Git', 'Tailwind', 'Figma']

const navbar = document.querySelector('.navbar')
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const updateNavbar = () => navbar.classList.toggle('scrolled', window.scrollY > 18)
updateNavbar()
window.addEventListener('scroll', updateNavbar, { passive: true })

const navLinks = document.querySelector('#navLinks')
navLinks.innerHTML = navItems.map((item) => `<a href="#${item.toLowerCase()}">${item}</a>`).join('') + '<a class="nav-contact" href="#contact">Start a project ↗</a>'

document.querySelector('#serviceGrid').innerHTML = services.map(([icon, number, title, text]) => `<article class="service-card"><span class="card-number">${number}</span><div class="service-icon">${icon}</div><h3>${title}</h3><p>${text}</p><a href="#contact" aria-label="Discuss ${title}">↗</a></article>`).join('')

document.querySelector('#projectGrid').innerHTML = projects.map(([title, type, text, stack, image]) => `<article class="project-card"><div class="project-image"><img src="${image}" alt="${title} placeholder image" loading="lazy"><span>${type}</span></div><div class="project-body"><h3>${title}</h3><p>${text}</p><div class="stack">${stack.map((item) => `<span>${item}</span>`).join('')}</div><a href="#contact">View case study ↗</a></div></article>`).join('')
document.querySelector('#skillList').innerHTML = skills.map((skill) => `<span>${skill}</span>`).join('')

if (!reducedMotion && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    })
  }, { threshold: 0.14 })
  document.querySelectorAll('.section-intro, .about-grid, .service-card, .project-card, .skills-layout, .quote-card, .contact-layout').forEach((element) => {
    element.classList.add('reveal')
    revealObserver.observe(element)
  })
}

document.querySelector('#themeToggle').addEventListener('click', () => {
  document.body.classList.toggle('light')
  document.querySelector('#themeToggle').textContent = document.body.classList.contains('light') ? '☾' : '☼'
})

document.querySelector('#menuToggle').addEventListener('click', (event) => {
  navLinks.classList.toggle('is-open')
  event.currentTarget.textContent = navLinks.classList.contains('is-open') ? '×' : '☰'
})
navLinks.addEventListener('click', () => navLinks.classList.remove('is-open'))

// document.querySelector('#contactForm').addEventListener('submit', (event) => {
//   event.preventDefault()
//   const formData = Object.fromEntries(new FormData(event.currentTarget))
//   console.log('BJTech enquiry:', formData)
//   document.querySelector('#formNote').textContent = 'Message logged. Thanks, I will be in touch soon.'
//   event.currentTarget.reset()
// })

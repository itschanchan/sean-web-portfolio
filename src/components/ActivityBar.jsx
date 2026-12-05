export default function ActivityBar() {
  const links = [
    { id: 'intro', label: 'Home', icon: 'home', href: '#intro-container' },
    { id: 'works', label: 'Works', icon: 'work', href: '#my-works' },
    { id: 'skills', label: 'Skills', icon: 'handyman', href: '#my-skills' },
    { id: 'resume', label: 'Resume', icon: 'article_person', href: '#my-resume' },
    { id: 'contact', label: 'Contact', icon: 'call', href: '#contact-me-container' },
  ]

  return (
    <nav
      className="activity-bar fixed top-[50%] right-[30px] -translate-y-[50%] flex flex-col gap-[20px] p-[20px_10px] z-[1000] rounded-[50px]"
      aria-label="Activity navigation"
    >
      {links.map((link) => (
        <a
          key={link.id}
          href={link.href}
          className="flex justify-center items-center cursor-pointer relative z-1 no-underline text-text-light transition-transform duration-200 transition-opacity duration-200 hover:scale-125 dark:text-text-dark"
          aria-label={link.label}
        >
          <span className="material-symbols-outlined text-[24px] text-text-light dark:text-text-dark">
            {link.icon}
          </span>
        </a>
      ))}
    </nav>
  )
}

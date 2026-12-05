import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value.trim(),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, company, message } = formData;

    if (!name || !email || !message) {
      alert("Please fill in all required fields.");
      return;
    }

    const targetEmail = "sean.andrei99@gmail.com";
    const subject = `Project Inquiry from ${name}`;
    let body = `Name: ${name}\nEmail: ${email}`;
    if (company) body += `\nCompany: ${company}`;
    body += `\n\nMessage:\n${message}`;

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(targetEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
  };

  const contactCards = [
    {
      title: "Email",
      icon: "mail",
      href: "mailto:sean.andrei99@gmail.com",
    },
    {
      title: "School Email",
      icon: "school",
      href: "mailto:andrei.lacson@ciit.edu.ph",
    },
    {
      title: "Facebook",
      icon: "face",
      href: "https://www.facebook.com/itschanchan22",
    },
    {
      title: "GitHub",
      icon: "terminal",
      href: "https://github.com/",
    },
  ];

  return (
    <section
      id="contact-me-container"
      className="flex flex-col items-start px-[80px]"
    >
      {/* <div className="max-w-7xl mx-auto w-full">
        <div className="contact text-left mb-12">
          <h1 className="font-display font-bold text-[4rem] lg:text-[5rem]">Get In Touch</h1>
          <hr className="my-6 w-20 mx-0 border-text-light dark:border-text-dark" />
          <p className="text-lg text-text-light dark:text-text-dark">
            You can reach me through any of the following channels:
          </p>
        </div>

        <div className="contact-form w-full max-w-[800px] mx-auto p-[3rem] rounded-[30px] flex flex-col mt-[4rem]">
          <form onSubmit={handleSubmit} className="flex flex-col">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="name"
                  className="font-montserrat font-semibold text-[0.95rem] mt-[1.5rem] mb-[0.5rem] ml-[10px] opacity-90 text-text-light dark:text-text-dark first:mt-0"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full p-[1.2rem_1.5rem] border border-glass-border rounded-[15px] text-text-light bg-[rgba(255,255,255,0.03)] focus:outline-none transition-all duration-300 dark:text-text-dark dark:bg-[rgba(0,0,0,0.30)] dark:border-[rgba(255,255,255,0.1)]"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="email"
                  className="font-montserrat font-semibold text-[0.95rem] mt-[1.5rem] mb-[0.5rem] ml-[10px] opacity-90 text-text-light dark:text-text-dark first:mt-0"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-[1.2rem_1.5rem] border border-glass-border rounded-[15px] text-text-light bg-[rgba(255,255,255,0.03)] focus:outline-none transition-all duration-300 dark:text-text-dark dark:bg-[rgba(0,0,0,0.30)] dark:border-[rgba(255,255,255,0.1)]"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="company"
                className="font-montserrat font-semibold text-[0.95rem] mt-[1.5rem] mb-[0.5rem] ml-[10px] opacity-90 text-text-light dark:text-text-dark first:mt-0"
              >
                Company Name [Optional]
              </label>
              <input
                type="text"
                id="company"
                name="company"
                placeholder="Your Company Name [Optional]"
                value={formData.company}
                onChange={handleChange}
                className="w-full p-[1.2rem_1.5rem] border border-glass-border rounded-[15px] text-text-light bg-[rgba(255,255,255,0.03)] focus:outline-none transition-all duration-300 dark:text-text-dark dark:bg-[rgba(0,0,0,0.30)] dark:border-[rgba(255,255,255,0.1)]"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="message"
                className="font-montserrat font-semibold text-[0.95rem] mt-[1.5rem] mb-[0.5rem] ml-[10px] opacity-90 text-text-light dark:text-text-dark first:mt-0"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                className="w-full p-[1.2rem_1.5rem] border border-glass-border rounded-[15px] text-text-light bg-[rgba(255,255,255,0.03)] focus:outline-none transition-all duration-300 dark:text-text-dark dark:bg-[rgba(0,0,0,0.30)] dark:border-[rgba(255,255,255,0.1)]"
              />
            </div>
            <button
              type="submit"
              className="w-full py-[1.2rem] rounded-[15px] border border-glass-border bg-[rgba(255,255,255,0.010)] text-text-light font-bold text-[1.1rem] cursor-pointer transition-all duration-300 dark:bg-[rgba(0,0,0,0.30)] dark:text-text-dark"
            >
              Send Message
            </button>
          </form>
        </div>

        <div className="contact-row mt-16 lg:mt-20 flex flex-wrap gap-[2rem] w-full justify-center">
          {contactCards.map((card) => (
            <a
              key={card.title}
              href={card.href}
              target={card.href.startsWith('http') ? '_blank' : undefined}
              rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="flex flex-col items-center gap-4 min-w-[150px] text-center text-decoration-none text-text-light dark:text-text-dark"
              style={{ color: 'inherit' }}
            >
              <div className="icon-box flex items-center justify-center w-[80px] h-[80px] rounded-[20px]">
                <span className="material-symbols-outlined text-[2.5rem] text-text-light dark:text-text-dark">
                  {card.icon}
                </span>
              </div>
              <span className="contact-title font-bold text-[1.1rem]">{card.title}</span>
            </a>
          ))}
        </div>
      </div> */}
    </section>
  );
}

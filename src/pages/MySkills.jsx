export default function MySkills() {
  const tools = [
    { icon: "code", label: "VS Code" },
    { icon: "smartphone", label: "Android Studio" },
    { icon: "devices", label: "Flutter" },
    { icon: "history", label: "Git & GitHub" },
    { icon: "database", label: "Firebase" },
    { icon: "send", label: "PHP MyAdmin" },
    { icon: "send", label: "mySQL" },
  ];

  return (
    <section
      id="my-skills"
      className="relative h-[120vh] w-full flex justify-center items-center"
    >
      {/* <div className="my-skills-container w-full">
        <div className="my-skills flex flex-col items-start px-[80px] mt-[100px]">
          <h1 className="font-display font-bold text-[5rem]">Skills</h1>
        </div>

        <div id="chroma-grid-container" className="relative w-full h-[100%] grid grid-cols-[repeat(var(--cols,3),320px)] grid-auto-rows-auto justify-center gap-[0.75rem] max-w-[1200px] mx-auto p-[1rem] box-border">
          <div className="tools-section mt-[40px] w-full">
            <h4 className="font-display font-bold text-[5rem] mb-[20px] text-text-light dark:text-text-dark">
              Development Tools
            </h4>
            <div className="tools-grid flex flex-wrap gap-[15px]">
              {tools.map((tool) => (
                <div
                  key={tool.label}
                  className="tool-chip flex items-center gap-8 p-[10px_20px] rounded-[50px] font-montserrat text-[0.9rem] text-text-light"
                >
                  <span className="material-symbols-outlined text-[18px] text-text-light dark:text-text-dark">
                    {tool.icon}
                  </span>
                  <span>{tool.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div> */}
    </section>
  );
}

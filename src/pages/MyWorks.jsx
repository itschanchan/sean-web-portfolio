import worksData from "../lib/catalog.json";

export default function MyWorks() {
  return (
    <section id="my-works" className="relative w-full">
      {/* <div className="my-works-title flex justify-between items-center px-[80px] pr-[100px] mb-0 h-[300px]">
        <div className="title-group flex flex-col">
          <p className="subtitle font-display font-bold text-[5em] m-0 leading-1">
            the Archived Projects
          </p>
          <h1 className="title font-display font-bold text-[5em] m-0 leading-1 text-text-light dark:text-text-dark">
            My Works
          </h1>
        </div>
        <p className="title-description max-w-[400px] text-right m-0 text-text-light dark:text-text-dark">
          Here are some of the projects I have worked on. Fully handcrafted with love
          and passion.
        </p>
      </div>

      <div className="works-container grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="works-carousel relative">
          <div
            id="carouselExampleIndicators"
            className="relative rounded-xl overflow-hidden shadow-lg border border-border"
          >
            <div className="carousel-inner h-64 lg:h-80">
              {worksData.works.map((work, index) => (
                <div
                  key={work.id}
                  className={`absolute inset-0 ${
                    index === 0 ? 'relative z-10 opacity-100' : 'opacity-0 transition-opacity duration-500'
                  }`}
                >
                </div>
              ))}
            </div>
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
              {worksData.works.map((_, index) => (
                <button
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === 0 ? 'bg-accent w-8' : 'bg-text/30'
                  }`}
                  aria-label={`Slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="works-descriptions-container space-y-6 pr-[100px]">
          {worksData.works.map((work) => (
            <div
              key={work.id}
              className="works-description relative p-[3rem] mb-[10rem] rounded-[20px]"
            >
              <h2 className="text-2xl font-bold text-text-light dark:text-text-dark mb-2">
                {work.project_title}
              </h2>
              <hr className="my-4 w-full border-border opacity-20" />
              <div className="mb-4">
                <span className="text-xs font-semibold text-accent uppercase tracking-wider">
                  Technologies
                </span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {work.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-1 rounded bg-[rgba(255,255,255,0.010)] text-accent font-semibold dark:bg-[rgba(0,0,0,0.30)] dark:text-accent"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-text-light leading-relaxed mb-4 dark:text-text-dark">
                {work.project_description}
              </p>
              <div className="mt-4 flex items-center gap-2">
                <strong className="text-sm text-text-light dark:text-text-dark">Team:</strong>
                <span className="text-sm text-text-light dark:text-text-dark">{work.team.join(', ')}</span>
              </div>
              {work.website_link && (
                <a
                  href={work.website_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block w-fit mt-[1.5rem] px-[0.8rem_1.5rem] border border-glass-border bg-[rgba(255,255,255,0.010)] text-text-light font-semibold text-[0.95rem] cursor-pointer transition-all duration-300 dark:bg-[rgba(0,0,0,0.30)] dark:text-text-dark"
                >
                  Visit Website <span aria-hidden="true">→</span>
                </a>
              )}
            </div>
          ))}
        </div>
      </div> */}
    </section>
  );
}

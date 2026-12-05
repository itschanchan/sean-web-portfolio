export default function MyResume() {
  return (
    <section
      id="my-resume"
      className="relative h-auto flex justify-center items-center w-full"
    >
      {/* <div className="resume-cv-row grid grid-cols-1 lg:grid-cols-2 gap-12 w-full">
        <div className="col-resume">
          <div className="resume-container">
            <div className="resume-title flex flex-col items-center m-0">
              <h1 className="font-display font-bold text-[2.5rem] text-text-light dark:text-text-dark">
                My Resume
              </h1>
            </div>
            <div className="my-resume mt-0 p-[3rem] w-full h-[500px] flex flex-col items-center">
              <div
                id="resume-folder-container"
                className="folder-container flex justify-center items-center w-full h-[300px] mt-[20px] mb-[20px]"
              >
                <div className="folder relative cursor-pointer transform-style-preserve-3d transition-all duration-200 ease-in">
                  <div className="folder__back relative w-[100px] h-[80px] bg-[var(--folder-back-color)] rounded-tl-[0px] rounded-tr-[10px] rounded-br-[10px] rounded-bl-[10px]">
                    <div className="folder__back__after absolute z-[0] bottom-[98%] left-[0] w-[30px] h-[10px] bg-[var(--folder-back-color)] rounded-tl-[5px] rounded-tr-[5px]"></div>
                  </div>
                  <div className="paper absolute z-[2] bottom-[10%] left-[50%] -translate-x-[50%] -translate-y-[-10%] w-[70%] h-[80%] bg-[var(--paper-1)] rounded-[10px] transition-all duration-300 ease-in-out"></div>
                  <div className="paper absolute z-[2] bottom-[10%] left-[50%] -translate-x-[50%] -translate-y-[-10%] w-[80%] h-[70%] bg-[var(--paper-2)] rounded-[10px] transition-all duration-300 ease-in-out"></div>
                  <div className="paper absolute z-[2] bottom-[10%] left-[50%] -translate-x-[50%] -translate-y-[-10%] w-[90%] h-[60%] bg-[var(--paper-3)] rounded-[10px] transition-all duration-300 ease-in-out"></div>
                  <div className="folder__front absolute z-[3] w-full h-full bg-[var(--folder-color)] rounded-tl-[5px] rounded-tr-[10px] rounded-br-[10px] rounded-bl-[10px] transform-origin-[bottom] transition-all duration-300 ease-in-out"></div>
                  <div className="folder__front right absolute z-[4] w-full h-full bg-[var(--folder-color)] rounded-tl-[5px] rounded-tr-[10px] rounded-br-[10px] rounded-bl-[10px] transform-origin-[bottom] transition-all duration-300 ease-in-out"></div>
                </div>
              </div>
              <p className="resume-instructions rounded-[50px] p-[1rem_2rem] text-text-light dark:text-text-dark">
                Here is a preview of my resume. Click the folder to open it!
              </p>
              <a
                href="/docs/sean-lacson-resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-[4rem] p-[3rem] w-full rounded-[30px] border border-glass-border bg-[rgba(255,255,255,0.010)] text-text-light font-semibold text-[1.1rem] cursor-pointer transition-all duration-300 dark:bg-[rgba(0,0,0,0.30)] dark:text-text-dark"
              >
                Open Resume <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>

        <div className="col-cv">
          <div className="cv-container">
            <div className="cv-title flex flex-col items-center m-0">
              <h1 className="font-display font-bold text-[2.5rem] text-text-light dark:text-text-dark">
                My Curriculum Vitae
              </h1>
            </div>
            <div className="my-cv mt-0 p-[3rem] w-full h-[500px] flex flex-col items-center">
              <div
                id="cv-folder-container"
                className="folder-container flex justify-center items-center w-full h-[300px] mt-[20px] mb-[20px]"
              >
                <div className="folder relative cursor-pointer transform-style-preserve-3d transition-all duration-200 ease-in">
                  <div className="folder__back relative w-[100px] h-[80px] bg-[var(--folder-back-color)] rounded-tl-[0px] rounded-tr-[10px] rounded-br-[10px] rounded-bl-[10px]">
                    <div className="folder__back__after absolute z-[0] bottom-[98%] left-[0] w-[30px] h-[10px] bg-[var(--folder-back-color)] rounded-tl-[5px] rounded-tr-[5px]"></div>
                  </div>
                  <div className="paper absolute z-[2] bottom-[10%] left-[50%] -translate-x-[50%] -translate-y-[-10%] w-[70%] h-[80%] bg-[var(--paper-1)] rounded-[10px] transition-all duration-300 ease-in-out"></div>
                  <div className="paper absolute z-[2] bottom-[10%] left-[50%] -translate-x-[50%] -translate-y-[-10%] w-[80%] h-[70%] bg-[var(--paper-2)] rounded-[10px] transition-all duration-300 ease-in-out"></div>
                  <div className="paper absolute z-[2] bottom-[10%] left-[50%] -translate-x-[50%] -translate-y-[-10%] w-[90%] h-[60%] bg-[var(--paper-3)] rounded-[10px] transition-all duration-300 ease-in-out"></div>
                  <div className="folder__front absolute z-[3] w-full h-full bg-[var(--folder-color)] rounded-tl-[5px] rounded-tr-[10px] rounded-br-[10px] rounded-bl-[10px] transform-origin-[bottom] transition-all duration-300 ease-in-out"></div>
                  <div className="folder__front right absolute z-[4] w-full h-full bg-[var(--folder-color)] rounded-tl-[5px] rounded-tr-[10px] rounded-br-[10px] rounded-bl-[10px] transform-origin-[bottom] transition-all duration-300 ease-in-out"></div>
                </div>
              </div>
              <p className="cv-instructions rounded-[50px] p-[1rem_2rem] text-text-light dark:text-text-dark">
                Here is a preview of my curriculum vitae. Click the folder to open it!
              </p>
              <a
                href="/docs/sean-lacson-cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-[4rem] p-[3rem] w-full rounded-[30px] border border-glass-border bg-[rgba(255,255,255,0.010)] text-text-light font-semibold text-[1.1rem] cursor-pointer transition-all duration-300 dark:bg-[rgba(0,0,0,0.30)] dark:text-text-dark"
              >
                Open CV <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div> */}
    </section>
  );
}

export default function Banner() {
  return (
    <div className="banner relative overflow-hidden min-h-[100vh]">
      <div className="sticky-wrapper w-full min-h-[100vh] flex flex-col justify-center items-center p-[5vh]_0 gap-[40px]">
        <div className="banner-content w-full max-w-[1400px] mx-auto px-[80px] flex justify-center items-center">
          <div className="bento-grid flex flex-col gap-[20px] w-full">
            <div className="upper-grid grid grid-cols-1/2 gap-0 w-full">
              <div className="left-col flex flex-col gap-0">
                <div className="sample-img-container relative w-full mb-[10px]">
                  <img
                    src="/assets/images/sample_images.svg"
                    alt="Sample Images"
                    className="w-full h-auto block"
                  />
                </div>
                <div className="text-[clamp(0.6rem,1vw,0.8rem)] font-semibold leading-1.4 text-text-light m-0">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Phasellus varius, odio tempor semper consequat, erat magna
                  sagittis leo, vulputate elementum dui mi sit amet orci.
                </div>
                <div className="bottom-left-group flex justify-between items-end gap-[20px] w-full">
                  <img
                    src="/assets/images/arrows_three.svg"
                    alt="Arrows"
                    className="w-[clamp(60px,8vw,100px)] h-auto invert brightness-[0.2] opacity-80 dark:invert-0 dark:opacity-100"
                  />
                </div>
              </div>
              <div className="right-col flex flex-col gap-0">
                <div className="l-shape-container relative w-[80%] ml-auto">
                  <span className="vertical-id absolute left-[10%] bottom-[18%] [writing-mode:vertical-rl] [text-orientation:mixed] font-display font-bold text-[clamp(5rem,15vw,12rem)] text-text-light leading-0.8">
                    000.
                  </span>
                  <img
                    src="/assets/images/l_shape.svg"
                    alt="L Shape"
                    className="invert brightness-[0.2] opacity-80 dark:invert-0 dark:opacity-100 w-full h-auto block"
                  />
                </div>
              </div>
            </div>

            <div className="lower-grid grid grid-cols-1/2 gap-[20px] w-full">
              <div className="lower-left-col flex flex-col gap-[20px]">
                <div className="liquid-section flex items-center justify-center w-full h-full">
                  <img
                    src="/assets/images/liquid_rectangle.svg"
                    alt="Liquid Shape"
                    className="invert brightness-[0.2] opacity-80 dark:invert-0 dark:opacity-100 w-full h-full object-cover object-center"
                  />
                </div>
              </div>
              <div className="lower-right-col flex flex-col gap-[20px]">
                <div className="decal-section flex items-center justify-between gap-[20px]">
                  <div className="outlined-box border border-[rgba(255,255,255,0.4)] rounded-2xl px-[30px] h-[clamp(60px,8vh,80px)] flex items-center flex-1 dark:border-[rgba(0,0,0,0.3)]">
                    <div className="solid-square w-[clamp(25px,2vw,40px)] h-[clamp(25px,2vw,40px)] bg-text-light dark:bg-[#333]" />
                  </div>
                  <img
                    src="/assets/images/decal.svg"
                    alt="Decal"
                    className="decal-icon h-[clamp(60px,8vh,80px)] w-auto invert brightness-[0.2] opacity-80 dark:invert-0 dark:opacity-100"
                  />
                </div>
                <div className="sub-row flex gap-[20px] items-stretch">
                  <div className="bottom-left-sub flex-1 flex flex-col justify-between gap-[30px] w-[450px]">
                    <p className="medium-text text-[clamp(0.9rem,1.2vw,1.1rem)] font-bold leading-1.4 text-text-light">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Phasellus varius
                    </p>
                    <img
                      src="/assets/images/polaroid_photo.svg"
                      alt="Polaroid Photo"
                      className="polaroid-img w-full h-auto block invert brightness-[0.2] opacity-80 dark:invert-0 dark:opacity-100"
                    />
                  </div>
                  <div className="bottom-right-sub flex-1.5 flex flex-col justify-end gap-[15px]">
                    <div className="gray-rectangle w-full aspect-[1.4] bg-[#d9d9d9]" />
                    <p className="text-[clamp(0.6rem,0.8vw,0.9rem)] font-bold leading-1.4 text-text-light mt-[10%]">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Phasellus varius, odio tempor semper consequat, erat magna
                      sagittis leo, vulputate elementum dui mi sit amet orci.
                      Quisque at elementum arcu. Mauris volutpat massa in nunc
                      faucibus semper.
                    </p>
                    <div className="flex items-center gap-4 mt-[5px]">
                      <h1 className="programmer-title text-[clamp(2.2rem,3vw,3.5rem)] font-extrabold tracking-[0.02em] text-text-light m-[5px]_0 leading-1 dark:text-[#333]">
                        PROGRAMMER
                      </h1>
                      <img
                        src="/assets/images/barcode.svg"
                        alt="Barcode"
                        className="barcode-icon w-full h-auto block invert brightness-[0.2] opacity-80 dark:invert-0 dark:opacity-100"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

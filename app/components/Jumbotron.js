"use client";
import ReactHtmlParser from "react-html-parser";
import { ParallaxProvider, ParallaxBanner } from "react-scroll-parallax";

const Jumbotron = ({ title, thecaption, cssClass, image, icon }) => {
  const caption = {
    translateY: [0, -30],
    scale: [1, 1.05, "easeOutCubic"],
    shouldAlwaysCompleteAnimation: true,
    expanded: false,
    className: "z-10 flex flex-col justify-center pt-[64px] px-8 sm:px-0 md:px-0 lg:px-0",
    children: (
      <div className="max-w-7xl w-full sm:w-7xl lg:w-7xl md:w-7xl mx-auto flex gap-12 items-center relative z-20 sm:px-0 md:px-0 lg:px-0">
        <div className="flex flex-col gap-4 flex-1">
          <h2 className="text-white text-[57px] font-[300] flex item-center gap-4">
            {icon ?
              <span className="material-symbols-outlined text-white text-[210px]!">
                editor_choice
              </span>
              :
              ""
            }
            {title != "" ?
              <span className="leading-[57px]">{ReactHtmlParser(title)}</span>
              : ""}
          </h2>
          <p className="text-white text-[17px] max-w-[400px]">{ReactHtmlParser(thecaption)}</p>
        </div>
        {image ?
          <div className="relative pr-40 flex-1">
            <img className="relative z-20" src={image} alt="" />
          </div>
          :
          ""
        }
      </div>
    ),
  };

  const overlay = {
    scale: [1, 1.1, "easeOutCubic"],
    shouldAlwaysCompleteAnimation: true,
    className: "h-full z-0",
  };

  return (
    <ParallaxProvider>
      <ParallaxBanner
        layers={[caption, overlay]}
        className={`jumboton relative h-[450px] ${cssClass}`}
      />
    </ParallaxProvider>
  );
};
export default Jumbotron;

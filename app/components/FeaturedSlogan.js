"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ReactHtmlParser from "react-html-parser";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(useGSAP);

const FeaturedSlogan = ({ title, caption, image, btn, inverted }) => {

  const containerFeatSlo = useRef();
  const tlFeatSlo = useRef();

  useGSAP(
    () => {
      const triggerFeatSlo = containerFeatSlo.current;

      tlFeatSlo.current = gsap
        .timeline()

        .fromTo(
          ".featslo-up",
          { y: 50 },
          {
            y: 0,
            opacity: 1,
            duration: 3,
            scrollTrigger: {
              trigger: triggerFeatSlo,
              start: "top center",
              end: "bottom bottom",
              scrub: 3,
              toggleActions: "play reverse play reverse",
            },
          }
        )
        .fromTo(
          ".featslo-side",
          { y: 50 },
          {
            y: 0,
            duration: 3,
            scrollTrigger: {
              trigger: triggerFeatSlo,
              start: "top center",
              end: "bottom bottom",
              scrub: 3,
              toggleActions: "play reverse play reverse",
            },
          }
        );
    },
    { scope: containerFeatSlo }
  );

  return (
    <section className="justify-center relative py-16 px-8 sm:px-0 md:px-0 lg:px-0" ref={containerFeatSlo}>
      <div
        className={`max-w-4xl mx-auto flex flex-col gap-12 items-center h-auto ${inverted ? "sm:flex-row-reverse md:flex-row-reverse lg:flex-row-reverse" : "sm:flex-row md:flex-row lg:flex-row"}`}
      >
        <div className={`p-4 featslo-up relative h-full flex-1 flex flex-col items-start`}>
          <img
            src={image}
            className="relative z-2"
            alt="blackplus-image"
          />         
        </div>

        <div className={`flex flex-col flex-1 featslo-side`}>
          <h2 className={`text-[44px] leading-[44px] mb-4`}>
            {ReactHtmlParser(title)}
          </h2>
          <p className="text-[16px] leading-[20px] inter mb-4">
            {ReactHtmlParser(caption)}
          </p>

           {btn ?
            <>
              <a
              target="_blank"
                className="text-white rounded-4xl bg-[#4655DC] hover:text-black border py-2 px-16 flex items-center w-fit overflow-hidden relative group cursor-pointer"
                href='https://app.facplus.mx/'
              >
                <span className="absolute w-64 h-0 transition-all duration-300 origin-center rotate-45 -translate-x-20 bg-white top-1/2 group-hover:h-64 group-hover:-translate-y-32 ease"></span>
                <span className="relative text-white transition duration-300 group-hover:text-black ease">Conoce más</span>
              </a></>
            :
            ""
          }
        </div>
      </div>
    </section>
  );
};
export default FeaturedSlogan;

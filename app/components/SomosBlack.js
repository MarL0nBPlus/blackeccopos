"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(useGSAP);

const logos = [
  { logo: "/images/logo-1.png" },
  { logo: "/images/logo-2.png" },
  { logo: "/images/logo-3.png" },
  { logo: "/images/logo-4.png" },
  { logo: "/images/logo-5.png" },
  { logo: "/images/logo-6.png" }
]

const SomosBlack = () => {

  const containerFeatSlo = useRef();
  const tlFeatSlo = useRef();

  useGSAP(
    () => {
      const triggerFeatSlo = containerFeatSlo.current;

      tlFeatSlo.current = gsap
        .timeline()

        .fromTo(
          ".featslo-up",
          { y: 50, opacity: 0 },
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
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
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
    <section className="justify-center relative py-20 px-8 sm:px-0 md:px-0 lg:px-0 bg-[url(/images/black-bkg.jpg)] bg-no-repeat bg-cover" ref={containerFeatSlo}>
      <div
        className={`max-w-4xl mx-auto flex flex-col justify-center sm:flex-row-reverse md:flex-row-reverse lg:flex-row-reverse gap-20 items-center h-auto `}
      >
        <div className="h-full flex-1 featslo-up">
          {
            <div className="grid grid-cols-3 gap-8 justify-between items-start w-full">
              {logos.map((log, idx) => (
                <img className=" h-auto" key={idx} src={log.logo} alt="cliente-logo" />
              ))}
            </div>
          }
        </div>

        <div className={`flex w-full sm:w-[30%] md:w-[30%] lg:w-[30%] flex-col featslo-side`}>
          <h2 className="text-white text-[65px] leading-[65px] mb-4">
            Somos BlackPlus
          </h2>
          <p className="text-white text-[16px] leading-[20px] inter mb-4">
            En nuestra historia hemos logrado conformar un equipo interdisciplinario de especialistas y soluciones de software que garantizan soluciones competitivas y resultados tangibles.
          </p>
        </div>
      </div>
    </section>
  );
};
export default SomosBlack;

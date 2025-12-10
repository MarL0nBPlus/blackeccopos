"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(useGSAP);

const YupioSec = () => {

  const containerContact = useRef();
  const tlContact = useRef();

  useGSAP(
    () => {
      const triggerContact = containerContact.current;

      tlContact.current = gsap
        .timeline()

        .fromTo(
          ".yup-up",
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 3,
            stagger: 0.9,
            scrollTrigger: {
              trigger: triggerContact,
              start: "top center",
              end: "bottom bottom",
              scrub: 3,
              toggleActions: "play reverse play reverse",
            },
          }
        )
    },
    { scope: containerContact }
  );

  return (
    <section id="DistribuidoresId" className="bg-[#0154FB]" ref={containerContact}>

      <div className="max-w-4xl mx-auto pt-10 flex items-center flex-col sm:flex-row md:flex-row lg:flex-row justify-between gap-8 px-8 sm:px-0 md:px-0 lg:px-0">
        <div className="yup-up flex-1 flex flex-col gap-2 items-start">
          <img src="/images/logo-4.png" alt="" />
          <p className="text-[15px] text-white mb-2">
            Contamos con una red de producto en inventario así como relación con los principales mayoristas en México y USA. Relizamos importaciones a nivel global.
          </p>
          <a
          target="_blank"
            className="text-white rounded-4xl bg-transparent hover:text-black border py-2 px-8 flex items-center w-fit overflow-hidden relative group cursor-pointer"
            href="https://yupio.mx/"
          >
            <span className="absolute w-64 h-0 transition-all duration-300 origin-center rotate-45 -translate-x-20 bg-white top-1/2 group-hover:h-64 group-hover:-translate-y-32 ease"></span>
            <span className="relative text-white transition duration-300 group-hover:text-black ease">Conoce más</span>
          </a>
        </div>
        <div>
          <img className="yup-up -mt-20" src="/images/transp-3.png" alt="" />
        </div>
      </div>
    </section>
  );
};
export default YupioSec;

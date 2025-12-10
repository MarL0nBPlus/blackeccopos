"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';
import {  Navigation } from 'swiper/modules';

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(useGSAP);

const ProductSlide = () => {

  const pagination = {
    clickable: true,
  };

  const containerServ = useRef();
  const tlServ = useRef();

  useGSAP(
    () => {
      const triggerServ = containerServ.current;

      tlServ.current = gsap
        .timeline()

        .fromTo(
          ".serv-up",
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 3,
            scrollTrigger: {
              trigger: triggerServ,
              start: "top center",
              end: "bottom bottom",
              scrub: 3,
              toggleActions: "play reverse play reverse",
            },
          }
        )
        .fromTo(
          ".serv-side",
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            scrollTrigger: {
              trigger: triggerServ,
              start: "top center",
              end: "bottom bottom",
              scrub: 3,
              toggleActions: "play reverse play reverse",
            },
          }
        )
        .fromTo(
          ".serv-side-rev",
          { y: -20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            scrollTrigger: {
              trigger: triggerServ,
              start: "top center",
              end: "bottom bottom",
              scrub: 3,
              toggleActions: "play reverse play reverse",
            },
          }
        );
    },
    { scope: containerServ }
  );

  const products = [
    {
      img: "./images/products/slide-exp.png",
      title: "Impresora térmica",
      category: "BE-90",
      number: "90",
      url: "",
    },
    {
      img: "./images/products/slide-exp.png",
      title: "Impresora térmica",
      category: "BE-102",
      number: "102",
      url: "",
    },
    {
      img: "./images/products/slide-exp.png",
      title: "Impresora térmica",
      category: "BE-202",
      number: "202",
      url: "",
    },
    {
      img: "./images/products/slide-exp.png",
      title: "Impresora térmica",
      category: "BE-301",
      number: "301",
      url: "",
    },
  ]

  return (
    <section className="justify-center relative pt-16 pb-28" ref={containerServ}>
      <div className="flex items-start flex-col sm:flex-row px-8 sm:px-0 md:px-0 lg:px-0 md:flex-row lg:flex-row pt-10 pb-8 sm:pb-0 md:pb-0 lg:pb-0 bg-[#F0EFFF] min-h-[290px] serv-side">
        <Swiper navigation={true} modules={[Navigation]} className="mySwiper max-w-full sm:max-w-3xl md:max-w-3xl lg:max-w-3xl mx-auto h-[230px] sm:h-[420px] md:h-[420px] lg:h-[420px] mt-2 mb-2 sm:-mb-28 md:-mb-28 lg:-mb-28 z-10 relative overflow-hidden">
          {
            products.map((item, idx) => (
              <SwiperSlide key={idx} className="items-center justify-center relative">
                <h2 className="absolute text-white text-[392px] -top-30 w-full text-center font-black z-10">{item.number}</h2>
                <div className="mx-auto flex gap-2 items-end z-20 relative">
                  <div className="w-[36%] flex justify-end">
                    <div className="flex flex-col gap-4 items-center">
                      <div>
                        <h3 className="text-[#1A1387]">{item.title}</h3>
                        <h2 className="text-[#1A1387] text-[50px] leading-[50px]"><strong>{item.category}</strong></h2>
                      </div>
                      <a target="_blank" className="rounded-4xl bg-[#4655DC] hover:text-black py-2 px-8 flex items-center w-fit overflow-hidden relative group cursor-pointer" href={item.url}>
                        <span className="absolute w-64 h-0 transition-all duration-300 origin-center rotate-45 -translate-x-20 bg-[#1A0262] top-1/2 group-hover:h-64 group-hover:-translate-y-32 ease"></span>
                        <span className="relative text-white transition duration-300 group-hover:text-white ease">Comienza gratis</span>
                      </a>
                    </div>
                  </div>
                  <div className="w-[50%] overflow-hidden">
                    <img className="w-full h-full object-contain" src={item.img} alt="" />
                  </div>
                </div>
              </SwiperSlide>
            ))
          }
        </Swiper>
      </div>
    </section>
  );
};
export default ProductSlide;

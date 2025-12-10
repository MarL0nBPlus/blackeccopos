'use client'
import { Swiper, SwiperSlide } from 'swiper/react';
import HtmlParser from 'react-html-parser';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import { Autoplay } from 'swiper/modules';

const slides = [
    {
        title: "Simplificamos tus ventas para crecer contigo",
        thecaption: "Somos una empresa internacional dedicada a la fabricación, importación y comercio de soluciones en hardware para “Puntos De Venta” tecnología.",       url: "",
        classes: "bg-[#4236FF] text-white",
        img_one: "./images/home-1.png",
    },
    {
        title: `Simplificamos tus ventas para crecer contigo`,
        thecaption: "Somos una empresa internacional dedicada a la fabricación, importación y comercio de soluciones en hardware para “Puntos De Venta” tecnología.",
        url: "",
        classes: "text-[#4236FF]",
        img_one: "./images/home-2.png",
    },
    {
        title: `Simplificamos tus ventas para crecer contigo`,
        thecaption: "Somos una empresa internacional dedicada a la fabricación, importación y comercio de soluciones en hardware para “Puntos De Venta” tecnología.",
        url: "",
        classes: "bg-[#08001E] text-white",
        img_one: "./images/home-3.png",
    },

]

const Slidehow = () => {
    return (
        <section className="pt-16 relative overflow-hidden">
            <Swiper
                slidesPerView={1}
                spaceBetween={0}
                loop={true}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                modules={[Autoplay]}
                className="mySwiper w-full">
                {
                    slides.map((item, idx) => (
                        <SwiperSlide key={idx} className={`relative flex! flex-col justify-center min-h-screen px-4 sm:px-0 md:px-0 lg:px-0 ${item.classes}`}>
                            <div className="max-w-7xl w-full sm:w-7xl lg:w-7xl md:w-7xl mx-auto flex gap-12 items-center relative z-20 sm:px-0 md:px-0 lg:px-0">
                                <div className="flex flex-col gap-4 flex-1">
                                    <h2 className="text-[57px] leading-[57px] font-[300] max-w-[670px]">
                                        {item.title != "" ? HtmlParser(item.title) : ""}
                                    </h2>
                                    <p className="text-[17px] max-w-[400px]">{item.thecaption}</p>
                                    <div className="flex flex-col gap-2">
                                        <a
                                            target="_blank"
                                            className="min-w-[260px] rounded-4xl bg-[#4655DC] hover:text-black border border-white py-2 px-8 flex items-center w-fit overflow-hidden relative group cursor-pointer"
                                            href=""
                                        >
                                            <span className="absolute w-64 h-0 transition-all duration-300 origin-center rotate-45 -translate-x-20 bg-white top-1/2 group-hover:h-64 group-hover:-translate-y-32 ease"></span>
                                            <span className="relative text-white transition duration-300 group-hover:text-black ease mx-auto">Conoce más</span>
                                        </a>
                                        <a
                                            className="text-white min-w-[260px] rounded-4xl bg-[#1A0262] hover:text-black py-2 px-8 flex items-center w-fit overflow-hidden relative group cursor-pointer"
                                            href=""
                                        >
                                            <span className="absolute w-64 h-0 transition-all duration-300 origin-center rotate-45 -translate-x-20 bg-white top-1/2 group-hover:h-64 group-hover:-translate-y-32 ease"></span>
                                            <span className="relative text-white transition duration-300 group-hover:text-black ease mx-auto">Conoce más</span>
                                        </a>

                                    </div>
                                </div>
                                <div className="relative pr-40 pt-40 flex-1">
                                    <img className="relative z-30" src={item.img_one} alt="" />
                                </div>
                            </div>
                        </SwiperSlide>
                    ))
                }
            </Swiper>
        </section>
    )
}
export default Slidehow
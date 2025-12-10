'use client'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import { Autoplay } from 'swiper/modules';

const products = [
    {
        img: "./images/products/producto-1.png",
        title: "Impresoras térmicas",
        url: "",
    },
    {
        img: "./images/products/producto-2.png",
        title: "Terminal PDV",
        url: "",
    },
    {
        img: "./images/products/producto-3.png",
        title: "Scanners",
        url: "",
    },
    {
        img: "./images/products/producto-4.png",
        title: "Cajones de dinero",
        url: "",
    },
    {
        img: "./images/products/producto-1.png",
        title: "Impresoras térmicas",
        url: "",
    },
    {
        img: "./images/products/producto-2.png",
        title: "Terminal PDV",
        url: "",
    },
    {
        img: "./images/products/producto-3.png",
        title: "Scanners",
        url: "",
    },
    {
        img: "./images/products/producto-4.png",
        title: "Cajones de dinero",
        url: "",
    },
    {
        img: "./images/products/producto-1.png",
        title: "Impresoras térmicas",
        url: "",
    },
    {
        img: "./images/products/producto-2.png",
        title: "Terminal PDV",
        url: "",
    },
    {
        img: "./images/products/producto-3.png",
        title: "Scanners",
        url: "",
    },
    {
        img: "./images/products/producto-4.png",
        title: "Cajones de dinero",
        url: "",
    },
]

const Productos = () => {

    return (
        <section className="py-10 px-4 sm:px-0 md:px-0 lg:px-0">
            <div className="max-w-7xl mx-auto">
                <Swiper
                    slidesPerView={4}
                    spaceBetween={30}
                    loop={true}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                    }}
                    modules={[Autoplay]}
                    className="mySwiper max-w-full sm:max-w-7xl md:max-w-7xl lg:max-w-7xl mx-auto my-6">
                    {
                        products.map((item, idx) => (
                            <SwiperSlide key={idx} className="bg-[#F8F8FF] rounded-sm p-2">
                                <div className='flex gap-1 items-end justify-between'>
                                    <div className='flex gap-2 flex-1'>
                                        <div className='w-[111px] h-[111px] relative overflow-hidden'>
                                            <img className='w-full h-full object-cover' src={item.img} alt="" />
                                        </div>
                                        <p className='text-[#1E1979] text-[17px]'>{item.title}</p>
                                    </div>
                                    <a href={item.url}>
                                        <span className="material-symbols-outlined text-[#635AFB] text-[21px]!">
                                            chevron_right
                                        </span>
                                    </a>
                                </div>
                            </SwiperSlide>
                        ))
                    }
                </Swiper>
                <a className='text-[16px] flex gap-2 items-center ml-auto w-fit' href="">
                    <span className='underline'>
                        Todas las categorías
                    </span>
                    <span className="material-symbols-outlined text-[#635AFB] text-[21px]!">
                        chevron_right
                    </span>
                </a>
            </div>
        </section>
    )
}
export default Productos
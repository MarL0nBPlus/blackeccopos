'use client'
import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';


// import required modules
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';

const SingleProduct = ({ id }) => {
    const [thumbsSwiper, setThumbsSwiper] = useState(null);

    return (
        <section className="py-16 px-8 sm:px-0 md:px-0 lg:px-0">
            <div className='max-w-7xl mx-auto flex gap-12'>
                <div className='flex-1 overflow-hidden relative'>
                    <Swiper
                        style={{
                            '--swiper-navigation-color': '#fff',
                            '--swiper-pagination-color': '#fff',
                        }}
                        spaceBetween={10}
                        navigation={true}
                        thumbs={{ swiper: thumbsSwiper }}
                        modules={[FreeMode, Navigation, Thumbs]}
                        className="productSwiper2"
                    >
                        <SwiperSlide>
                            <img src="/images/products/producto-5.png" />
                        </SwiperSlide>
                        <SwiperSlide>
                            <img src="/images/products/producto-6.png" />
                        </SwiperSlide>
                        <SwiperSlide>
                            <img src="/images/products/producto-7.png" />
                        </SwiperSlide>
                        <SwiperSlide>
                            <img src="/images/products/producto-8.png" />
                        </SwiperSlide>
                        <SwiperSlide>
                            <img src="/images/products/producto-6.png" />
                        </SwiperSlide>
                    </Swiper>
                    <Swiper
                        onSwiper={setThumbsSwiper}
                        spaceBetween={10}
                        slidesPerView={4}
                        freeMode={true}
                        watchSlidesProgress={true}
                        modules={[FreeMode, Navigation, Thumbs]}
                        className="productSwiper"
                    >
                        <SwiperSlide>
                            <img src="/images/products/producto-5.png" />
                        </SwiperSlide>
                        <SwiperSlide>
                            <img src="/images/products/producto-6.png" />
                        </SwiperSlide>
                        <SwiperSlide>
                            <img src="/images/products/producto-7.png" />
                        </SwiperSlide>
                        <SwiperSlide>
                            <img src="/images/products/producto-8.png" />
                        </SwiperSlide>
                        <SwiperSlide>
                            <img src="/images/products/producto-6.png" />
                        </SwiperSlide>
                    </Swiper>
                </div>
                <div className='flex-1 py-10 flex flex-col gap-2'>
                    <p className='text-[16px]'>Impresoras Térmicas</p>
                    <h2 className='text-[45px] text-[#4236FF]'>Impresora Térmica BE-202</h2>
                    <p className='text-[16px]'>Cuenta con detector de billetes falsos, Tiene 2 interfaces USB y Serial, un puerto RJ11 para conexión a cajón de dinero y puerto RJ45 para Ethernet Capacidad de impresión para códigos QR</p>
                    <hr className='my-6' />
                    <div className="flex flex-col gap-2">
                        <a
                            target="_blank"
                            className="w-full rounded-4xl bg-[#4655DC] hover:text-black border border-white py-2 px-8 flex items-center overflow-hidden relative group cursor-pointer"
                            href=""
                        >
                            <span className="absolute w-64 h-0 transition-all duration-300 origin-center rotate-45 -translate-x-20 bg-white top-1/2 group-hover:h-64 group-hover:-translate-y-32 ease"></span>
                            <span className="relative text-white transition duration-300 group-hover:text-black ease mx-auto">Descargar ficha técnica</span>
                        </a>
                        <a
                            className="text-white w-full rounded-4xl bg-[#1A0262] hover:text-black py-2 px-8 flex items-center overflow-hidden relative group cursor-pointer"
                            href=""
                        >
                            <span className="absolute w-64 h-0 transition-all duration-300 origin-center rotate-45 -translate-x-20 bg-white top-1/2 group-hover:h-64 group-hover:-translate-y-32 ease"></span>
                            <span className="relative text-white transition duration-300 group-hover:text-black ease mx-auto">Dónde comprar</span>
                        </a>

                    </div>
                </div>
            </div>

            <div className='max-w-7xl mx-auto flex py-16'>
                <div className='flex-1'>
                    <p><strong>Metodo de impresión:</strong> Térmico directo <br/>
                        <strong>Velocidad de impresión:</strong> 260 mm/s <br/>
                        <strong>Resolución de la impresión: </strong>203 DPI / 576p/l o 640p/l <br/>
                        <strong>ROM / SRAM Flash:</strong> 256 KB</p>
                </div>
                <div className='flex-1'>
                    <p><strong>Buffer:</strong> 256 KB <br/>
                        <strong>Tipografía:</strong> Fuente A: 12x24, Fuente B: 24x24 <br/>
                        <strong>Número de columnas:</strong> Fuente: 48 líneas, Fuente: 64 líneas</p>
                </div>
            </div>
        </section>
    )
}
export default SingleProduct
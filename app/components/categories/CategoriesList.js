import HtmlParser from "react-html-parser"
const products = [
    {
        img: "./images/products/producto-1.png",
        title: "Impresoras térmicas",
        id: "1",
        caption: "Diseñadas para <strong>mejorar la eficiencia operativa</strong>, agilizar procesos de cobro y ofrecer una experiencia de usuario moderna y segura."
    },
    {
        img: "./images/products/producto-2.png",
        title: "Terminal PDV",
        id: "2",
        caption: "Nuestra solucione para los más exigentes que buscan mejorar su <strong>productividad</strong> y <strong>aumentar la velocidad</strong> de las operaciones."
    },
    {
        img: "./images/products/producto-3.png",
        title: "Scanners",
        id: "3",
        caption: "Para los que requieren de un scanner <strong>confiable</strong> de diseño compacto y conexión con cualquier equipo."
    },
    {
        img: "./images/products/producto-4.png",
        title: "Cajones de dinero",
        id: "4",
        caption: "<strong>Ligeros y flexibles</strong>, ideales, para todos los negocios que necesiten una solución a sus necesidades de PDV."
    }
]

const CategoriesList = () => {
    return (
        <section className="py-16 px-8 sm:px-0 md:px-0 lg:px-0">
            <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-4">
                {
                    products.map((item, idx) => (
                        <a href={`/categories/${item.id}`} key={idx} className="bg-[#F0EFFF] rounded-sm p-2">
                            <div className='flex gap-1 items-start justify-between'>
                                <div className='flex gap-8 flex-1'>
                                    <div className='w-[111px] h-[111px] relative overflow-hidden'>
                                        <img className='w-full h-full object-cover' src={item.img} alt="" />
                                    </div>
                                    <div>
                                        <p className='text-[22px]'>{item.title}</p>
                                        <p className="text-[16px]">{HtmlParser(item.caption)}</p>
                                    </div>
                                </div>
                            </div>
                        </a>
                    ))
                }
            </div>
        </section>
    )
}
export default CategoriesList
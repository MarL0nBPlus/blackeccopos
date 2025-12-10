import HtmlParser from "react-html-parser"
const products = [
    {
        img: "/images/products/producto-5.png",
        title: "Impresora térmica",
        category: "BE-90",
        id: "1",
    },
    {
        img: "/images/products/producto-6.png",
        title: "Impresora térmica",
        category: "BE-102",
        id: "2",
    },
    {
        img: "/images/products/producto-7.png",
        title: "Impresora térmica",
        category: "BE-202",
        id: "3",
    },
    {
        img: "/images/products/producto-8.png",
        title: "Impresora térmica",
        category: "BE-301",
        id: "4",
    },
]

const SingleCategory = ({id}) => {

    return (
        <section className="py-16 px-8 sm:px-0 md:px-0 lg:px-0">
            <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-4 md:grid-cols-4 lg:grid-cols-4 gap-4">
                {
                    products.map((item, idx) => (
                        <div key={idx} className="bg-[#F0EFFF] p-4 rounded-sm flex-1 flex flex-col justify-between items-center gap-2">
                            <div className='w-[250px] h-[184px] relative overflow-hidden'>
                                <img className='w-full h-full object-cover' src={item.img} alt="" />
                            </div>
                            <div className="w-full">
                                <h2>{item.title}</h2>
                                <div className="flex justify-between items-start">
                                    <h2><strong>{item.category}</strong></h2>
                                    <a href={`./${id}/product/${item.id}`}>
                                        <span className="material-symbols-outlined text-[#635AFB] text-[21px]!">
                                            chevron_right
                                        </span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </section>
    )
}
export default SingleCategory
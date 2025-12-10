import Simplificamos from "@/app/components/about/Simplificamos"
import FeaturedSlogan from "@/app/components/FeaturedSlogan"
import FeaturedProducts from "@/app/components/home/FeaturedProducts"
import Slogan from "@/app/components/home/Slogan"
import SingleProduct from "@/app/components/product/SingleProduct"
import SomosBlack from "@/app/components/SomosBlack"
import YupioSec from "@/app/components/YupioSec"

const Category = ({ params }) => {

    const featImageUrl_2 = '/images/home/featured-2.png'
    const caption_2 = `Nuestros socios de negocio son los <strong>principales mayoristas de tecnología</strong> con quienes trabajamos de la mano para llevar soluciones a todo el territorio mexicano.`

    const sloganIcon = 'download_done'
    const sloganTitle = 'Check POS'
    const sloganSubtitle = 'Software para <br /> punto de venta'

    const sloganIcon_2 = 'editor_choice'
    const sloganTitle_2 = 'Garantía BlackPlus'
    const sloganCaption = 'Sabemos que la operación de tu negocio no puede detenerse, por ello contamos con garantía expres.'
    return (
        <main>
            <SingleProduct id={params.id_product} />
            <Simplificamos />
            <FeaturedSlogan caption={caption_2} image={featImageUrl_2} btn={false} />
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg gap-6 justify-between items-center">
                <Slogan icon={sloganIcon_2} title={sloganTitle_2} caption={sloganCaption} />
                <Slogan icon={sloganIcon} title={sloganTitle} subtitle={sloganSubtitle} />
            </div>
            <FeaturedProducts />
            <div className="max-w-xl mx-auto my-16">
                <h2 className="text-[40px] text-center">Solicita tu asesoría ahora</h2>
                <p className="text-[17px] text-center">Lleva tu negocio al siguiente nivel con nuestras soluciones de TI Contáctanos hoy y descubre cómo la tecnología puede impulsar tu crecimiento.</p>
                <a
                    target="_blank"
                    className="text-white rounded-4xl mx-auto bg-[#4655DC] hover:text-black border py-2 px-16 flex items-center w-fit overflow-hidden relative group cursor-pointer mt-4"
                    href='https://app.facplus.mx/'
                >
                    <span className="absolute w-64 h-0 transition-all duration-300 origin-center rotate-45 -translate-x-20 bg-white top-1/2 group-hover:h-64 group-hover:-translate-y-32 ease"></span>
                    <span className="relative text-white transition duration-300 group-hover:text-black ease">Conoce más</span>
                </a>
            </div>
            <SomosBlack />
        </main>
    )
}
export default Category
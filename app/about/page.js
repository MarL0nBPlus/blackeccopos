import ClientesTipo from "../components/about/ClientesTipo"
import Mision from "../components/about/Mision"
import ModeloPlus from "../components/about/ModeloPlus"
import Simplificamos from "../components/about/Simplificamos"
import SloganAbout from "../components/about/SloganAbout"
import FeaturedSlogan from "../components/FeaturedSlogan"
import Jumbotron from "../components/Jumbotron"
import SomosBlack from "../components/SomosBlack"

const featImageUrl_2 = './images/home/featured-2.png'
const caption = `Blackecco POS es una empresa internacional dedicada a la <strong>fabricación y al comercio de soluciones en hardware para "Puntos de  Venta"</strong>. Nuestro enfoque es ofrecer soluciones innovadoras con alta  calidad y rendimiento en impresoras térmicas, lectores de códigos,  cajones de dinero, PDV y más.`

const caption_2 = `Brindamos soluciones en tecnología a la medida de tu negocio, porque entendemos que cada empresa es única. Potenciamos tus ventas para que alcances nuevas metas, <strong>equipándote con herramientas innovadoras que se adaptan a tus necesidades</strong> y te ayudan a crecer sin límites.`
const About = () => {
    return (
        <main>
            <Jumbotron title={"Simplificamos tus procesos de venta con soluciones eficientes"} image={"./images/acerca-enc.png"} cssClass={"bg-[#635AFB]"} />
            <FeaturedSlogan caption={caption} image={featImageUrl_2} btn={false} />
            <Mision />
            <Simplificamos />
            <FeaturedSlogan caption={caption_2} image={featImageUrl_2} btn={false} inverted={true} />
            <hr className="max-w-7xl mx-auto h-1 my-10 border-[#C3C3C3]" />
            <ClientesTipo />
            <ModeloPlus />
            <SloganAbout />
            <SomosBlack />
        </main>
    )
}
export default About
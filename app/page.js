import FeaturedSlogan from "./components/FeaturedSlogan";
import FeaturedProducts from "./components/home/FeaturedProducts";
import Productos from "./components/home/Productos";
import ProductSlide from "./components/home/ProductSlide";
import Slidehow from "./components/home/Slideshow";
import Slogan from "./components/home/Slogan";
import Jumbotron from "./components/Jumbotron";
import SomosBlack from "./components/SomosBlack";
import YupioSec from "./components/YupioSec";

export default function Home() {

  const featImageUrl = './images/home/featured.png'
  const featTitle = 'Agiliza tus ventas con tecnología de <strong> alto rendimiento</strong>'
  const caption = `Desde cajones de dinero hasta kioscos AiO, descubre la innovación que impulsa tu negocio.`

  const sloganIcon = 'download_done'
  const sloganTitle = 'Check POS'
  const sloganSubtitle = 'Software para <br /> punto de venta'
  const sloganImagen = "./images/home/slogan.png"

  const featImageUrl_2 = './images/home/featured-2.png'
  const caption_2 = `Nuestros socios de negocio son los <strong>principales mayoristas de tecnología</strong> con quienes trabajamos de la mano para llevar soluciones a todo el territorio mexicano.`

  const sloganIcon_2 = 'editor_choice'
  const sloganTitle_2 = 'Garantía BlackPlus'
  const sloganCaption = 'Sabemos que la operación de tu negocio no puede detenerse, por ello contamos con garantía expres.'
  const sloganImagen_2 = "./images/home/slogan-2.png"

  return (

    <main className="main">
      <Slidehow/>
      <Productos />
      <FeaturedSlogan title={featTitle} caption={caption} image={featImageUrl} btn={true} />
      <FeaturedProducts />
      <Slogan icon={sloganIcon} title={sloganTitle} subtitle={sloganSubtitle} img={sloganImagen}/>
      <ProductSlide />
      <FeaturedSlogan caption={caption_2} image={featImageUrl_2} btn={false} />
      <Slogan icon={sloganIcon_2} title={sloganTitle_2} caption={sloganCaption} img={sloganImagen_2}/>
      <YupioSec />
      <SomosBlack />
    </main>

  );
}

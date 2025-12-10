import CategoriesList from "../components/categories/CategoriesList"
import Jumbotron from "../components/Jumbotron"
import SomosBlack from "../components/SomosBlack"

const Categories = () => {

    const jumTitle = "Soluciones Tecnológicas para Puntos de Venta"
    const jumCaption = "Diseñadas para <strong>mejorar la eficiencia operativa</strong>, agilizar procesos de cobro y ofrecer una experiencia de usuario moderna y segura."

    return (
        <main>
            <Jumbotron title={jumTitle} thecaption={jumCaption} image={"./images/categories-enc.png"} cssClass={"bg-[#524BCD]"} />
            <CategoriesList/>
            <SomosBlack/>
        </main>
    )
}
export default Categories
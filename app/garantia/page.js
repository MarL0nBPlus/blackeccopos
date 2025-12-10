import SomosBlack from "../components/SomosBlack"
import Jumbotron from "../components/Jumbotron"
import GarantiaForm from "../components/garantia/GarantiaForm"

const Category = () => {

    const jumTitle = "Simplificamos tus ventas para crecer contigo"
    
    return (
        <main>
            <Jumbotron title={jumTitle} cssClass={"bg-[#635AFB]"} icon={true} />
            <GarantiaForm/>
            <SomosBlack />
        </main>
    )
}
export default Category
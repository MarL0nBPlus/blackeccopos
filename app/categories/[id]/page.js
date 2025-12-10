import SingleCategory from "@/app/components/categories/SingleCategory"
import Jumbotron from "@/app/components/Jumbotron"
import SomosBlack from "@/app/components/SomosBlack"

const Category = ({params}) => {

    const jumTitle = "Simplificamos tus ventas para crecer contigo"
    return (
        <main>
            <Jumbotron title={jumTitle} image={"/images/home/printer.png"} cssClass={"bg-[#2D2798]"} />
            <SingleCategory id={params.id}/>
            <SomosBlack/>
        </main>
    )
}
export default Category
const SloganAbout = () => {
    return (
        <section className="py-16 px-4 sm:px-0 md:px-0 lg:px-0">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row md:flex-row lg:flex-row gap-2 items-end">

            </div>

            <div className="max-w-4xl mx-auto pt-10 flex items-center flex-col sm:flex-row md:flex-row lg:flex-row justify-between gap-8 px-2 sm:px-0 md:px-0 lg:px-0">
                <div className="yup-up flex-1 flex flex-col gap-2 items-start">
                    <h2 className="text-[40px] leading-[44px] max-w-[377px] pb-4">
                        <span><strong>POS</strong> Importaciones</span>
                    </h2>
                    <p className="max-w-[377px] mb-4">Contamos con una red de producto en inventario así como relación con los principales mayoristas en México y USA.
                        Relizamos importaciones a nivel global.
                        <br /><br />
                        Con lo que nuestro catálogo de productos es de cerca de <strong>20,000 productos</strong>.</p>
                    <div className="flex gap-10">
                        <ul className="list-disc">
                            <li>Equipos de Computo</li>
                            <li>Punto de Venta</li>
                            <li>Impresión</li>
                            <li>Accesorios</li>
                            <li>Pantallas</li>
                            <li>Redes</li>
                            <li>Biométricos</li>
                        </ul>
                        <ul className="list-disc">
                            <li>Almacenamiento</li>
                            <li>Entretenimiento</li>
                            <li>Comunicaciones</li>
                            <li>Refacciones:</li>
                            <ul className="list-disc ml-4">
                                <li>Pantallas</li>
                                <li>Consumibles</li>
                                <li>Componentes</li>
                            </ul>
                        </ul>
                    </div>
                </div>
                <div>
                    <img className="yup-up" src="/images/about/mundo.png" alt="" />
                </div>
            </div>
        </section>
    )
}
export default SloganAbout
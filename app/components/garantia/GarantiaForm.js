'use client'
import { useState } from "react"
import { useActionState } from "react";

const initialState = {
    success: "",
    errors: {
        nombre_serie: "",
        serie: "",
        lugar: "",
        nombre: "",
        apellido: "",
        correo: "",
        empresa: "",
        telefono: "",
    }
};

const sendGarantia = () => { }

const GarantiaForm = () => {
    const [success, setSuccess] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault()
        setSuccess(true);
    }

    const [state, formAction] = useActionState(sendGarantia, initialState);

    return (
        <section className="py-10 px-4 sm:px-0 md:px-0 lg:px-0">
            <div className="flex flex-col sm:flex-row md:flex-row lg:flex-row max-w-5xl mx-auto gap-20">
                <div className="flex-1 flex flex-col  gap-4">
                    <h2 className="text-[30px] leading-[34px]">Agiliza tus ventas con tecnología de <strong className="font-[900]!">alto rendimiento</strong></h2>
                    <p className="text-[17px] tracking-[2px]">Blackecco POS es una empresa internacional dedicada a la <strong>fabricación y al comercio de soluciones en hardware para "Puntos de  Venta"</strong>. Nuestro enfoque es ofrecer soluciones innovadoras con alta  calidad y rendimiento en impresoras térmicas, lectores de códigos,  cajones de dinero, PDV y más.</p>
                </div>
                <div className="flex-1">
                    <form className="flex flex-col gap-4" action={formAction}>

                        {!success ?
                            <>
                                <div className="flex gap-2">
                                    <div className="w-1/2"><label className="text-[#85878C] text-[11px] font-bold">Nombre <span className="text-red-600">*</span></label>
                                        <input name="nombre" type="text" className="w-full bg-[#9A9A9A26] p-2 mb-3" />
                                        {state.errors?.nombre && (
                                            <p className="text-red-500 text-[11px] -mt-2">{state.errors.nombre}</p>
                                        )}
                                    </div>
                                    <div className="w-1/2">
                                        <label className="text-[#85878C] text-[11px] font-bold">Correo electrónico <span className="text-red-600">*</span></label>
                                        <input name="correo" type="email" className="w-full bg-[#9A9A9A26] p-2 mb-3" />
                                        {state.errors?.correo && (
                                            <p className="text-red-500 text-[11px] -mt-2">{state.errors.correo}</p>
                                        )}
                                    </div>
                                </div>


                                <div><label className="text-[#85878C] text-[11px] font-bold">Producto <span className="text-red-600">*</span></label>
                                    <select name="producto" type="text" className="w-full bg-[#9A9A9A26] p-2 mb-3">
                                        <option value="" key="">Selecciona una opción</option>
                                    </select>

                                    {state.errors?.serie && (
                                        <p className="text-red-500 text-[11px] -mt-2">{state.errors.serie}</p>
                                    )}
                                </div>


                                <div><label className="text-[#85878C] text-[11px] font-bold">Número de serie S/N <span className="text-red-600">*</span></label>
                                    <input name="serie" type="text" className="w-full bg-[#9A9A9A26] p-2 mb-3" />
                                    {state.errors?.serie && (
                                        <p className="text-red-500 text-[11px] -mt-2">{state.errors.serie}</p>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    className="text-white rounded-4xl bg-[#4655DC] hover:text-black border py-2 px-14 flex items-center w-fit overflow-hidden relative group cursor-pointer text-center text-[14px]"

                                >
                                    <span className="absolute w-64 h-0 transition-all duration-300 origin-center rotate-45 -translate-x-20 bg-white top-1/2 group-hover:h-64 group-hover:-translate-y-32 ease"></span>
                                    <span className="relative text-white transition duration-300 group-hover:text-black ease text-center w-full">Registra tu equipo</span>
                                </button>
                            </>
                            :
                            <>
                                <p className="text-center text-[17px] text-[#85878C] font-bold mb-4">Equipo registrado con éxito</p>
                                <hr className="border-[#85878C] my-4" />
                                <span className="material-symbols-outlined text-110 mx-auto my-12 w-full text-center">
                                    check
                                </span>
                                <button
                                    onClick={() => setSuccess(false)}
                                    className="text-white rounded-4xl bg-[#4655DC] hover:text-black border py-2 px-8 flex items-center w-full overflow-hidden relative group cursor-pointer text-center uppercase"

                                >
                                    <span className="absolute w-64 h-0 transition-all duration-300 origin-center rotate-45 -translate-x-20 bg-white top-1/2 group-hover:h-64 group-hover:-translate-y-32 ease"></span>
                                    <span className="relative text-white transition duration-300 group-hover:text-black ease text-center uppercase w-full">Registrar un nuevo equipo</span>
                                </button>
                            </>
                        }

                        <p className="text-[13px] leading-[16px] text-[#635AFB]"><small>
                            Blackecco POS es una empresa internacional dedicada a la fabricación y al comercio de soluciones en hardware para "Puntos de  Venta". Nuestro enfoque es ofrecer soluciones innovadoras con alta  calidad y rendimiento en impresoras térmicas, lectores de códigos,  cajones de dinero, PDV y más.
                        </small></p>
                    </form>
                </div>
            </div>
        </section>
    )
}
export default GarantiaForm
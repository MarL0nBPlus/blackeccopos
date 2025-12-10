const Footer = () => {
  return (
    <footer className="bg-[#08001E] pt-10 px-4 sm:px-0 md:px-0 lg:px-0">


      <div className="max-w-5xl mx-auto mt-6">
        <div className="flex gap-12 justify-between py-4 items-center flex-col sm:flex-row md:flex-row lg:flex-row mb-10">
          <a href="/"><img src="/logo-footer.svg" alt="" /></a>

          <a className="text-white opacity-80 text-[12px]" href="/">
            Inicio
          </a>

          <a className="text-white opacity-80 text-[12px]" href="#">
            Productos
          </a>

          <a className="text-white opacity-80 text-[12px]" href="#">
            Garantía
          </a>

          <a className="text-white opacity-80 text-[12px]" href="#">
            Alianza
          </a>


          {
          <a href="#"
            className="rounded-4xl bg-[#4655DC] hover:text-black py-2 px-12 flex items-center w-fit overflow-hidden relative group cursor-pointer"

          >
            <span className="absolute w-64 h-0 transition-all duration-300 origin-center rotate-45 -translate-x-20 bg-white top-1/2 group-hover:h-64 group-hover:-translate-y-32 ease"></span>
            <span className="relative text-white text-[14px] transition duration-300 group-hover:text-black ease">Cotiza aquí</span>
          </a>
          }
        </div>

        <div className="flex justify-between gap-6">
          <div className="flex flex-col gap-2 flex-1">
            <p className="text-[11px] text-white">BLACK ECCO POS 2025 ®. Todos los derechos reservados.</p>
            <hr className="border-[#f9f9f9]/40 " />
            <div className="flex justify-between">
              <div className="flex gap-2 items-center">
                <a href="/politicas" className="text-[11px] text-white underline ">Política de Cookies</a>
                <span className="text-white">|</span>
                <a href="/terminos" className="text-[11px] text-white underline ">Términos y condiciones</a> <span className="text-white">|</span>
                <a href="/aviso" className="text-[11px] text-white underline ">Aviso legal</a>
              </div>
              <div className="flex gap-4 items-center">
                <a href="#" className="text-[11px] text-white underline "><img src="/images/face.svg" alt="" /></a>
                <a href="#" className="text-[11px] text-white underline "><img src="/images/insta.svg" alt="" /></a>
              </div>
            </div>
          </div>
          <div>
            <img className="max-w-[180px]" src="/images/powered.png" alt="" />
          </div>
        </div>
      </div>

    </footer>
  );
};
export default Footer;

import HtmlParser from "react-html-parser"
const Slogan = ({ icon, title, subtitle, caption, img }) => {
    return (
        <section className="py-16 px-8 sm:px-0 md:px-0 lg:px-0">
            <div className="min-h-[200px] max-w-5xl mx-auto flex flex-col sm:flex-row md:flex-row lg:flex-row bg-[#635AFB] rounded-xl">
                <div className="flex flex-1 gap-4 items-center justify-center p-6">
                    <span className="material-symbols-outlined text-white text-[90px]!">
                        {icon}
                    </span>
                    <div>
                        <h3 className="text-white text-[30px]">{title}</h3>
                        {subtitle ? <h2 className="text-white text-[40px] leading-[42px]">{HtmlParser(subtitle)}</h2> : ""}
                        {caption ? <p className="text-white text-[17px]">{HtmlParser(caption)}</p> : ""}
                    </div>
                </div>
                {
                    img ?
                        <div className="flex-1 overflow-hidden">
                            <img className="w-full h-full object-cover" src={img} alt="" />
                        </div>
                        :
                        ""
                }
            </div>
        </section>
    )
}
export default Slogan
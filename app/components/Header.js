import { Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import ReactCountryFlag from 'react-country-flag'

const navigation = [
    { name: 'Inicio', href: '/', current: true },
    { name: 'Acerca de', href: '/about', current: false },
    { name: 'Productos', href: '/categories', current: false },
    { name: 'Servicios', href: '/#', current: false },
    { name: 'Contacto', href: '/#', current: false }
]

function classNames(...classes) {
    return classes.filter(Boolean).join(' ')
}
const Header = () => {
    return (
        <Disclosure as="nav" className="fixed z-20 w-full bg-white">
            <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
                <div className="relative flex h-16 items-center justify-between gap-4">

                    <div className="flex flex-1 items-center justify-start ml-0 sm:justify-center md:justify-center lg:justify-center sm:items-stretch">
                        <div className="flex shrink-0 items-center">
                            <a href="/">
                                <img
                                    width={136}
                                    alt="Blackplus"
                                    src="/logo.png"
                                />
                            </a>
                        </div>
                        <div className="hidden sm:ml-auto sm:flex sm:flex-col justify-center">
                            <div className="flex space-x-4">
                                {navigation.map((item) => (
                                    <a
                                        key={item.name}
                                        href={item.href}
                                        aria-current={item.current ? 'page' : undefined}
                                        className={classNames(
                                            item.current ? 'text-[#242424] hover:text-[#4236FF]' : 'hover:text-[#4236FF] text-[#242424]',
                                            'rounded-md px-3 py-2 text-[16px] font-[400] relative regular-menu-item',
                                        )}
                                    >
                                        {item.name}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="relative inset-y-0 left-0 flex items-center sm:hidden">
                        {/* Mobile menu button*/}
                        <DisclosureButton className="group relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-700 hover:text-white focus:ring-2 focus:ring-white focus:outline-hidden focus:ring-inset">
                            <span className="relative -inset-0.5" />
                            <span className="sr-only">Open main menu</span>
                            <Bars3Icon aria-hidden="true" className="block size-6 group-data-open:hidden" />
                            <XMarkIcon aria-hidden="true" className="hidden size-6 group-data-open:block" />
                        </DisclosureButton>
                    </div>
                    <div className="relative inset-y-0 right-0 flex items-center justify-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
                        {
                        <Menu as="div" className="relative mx-0 sm:mx-4 md:mx-4 lg:mx-4">
                            <div>
                                <MenuButton className="relative flex items-center gap-2 rounded-full text-sm focus:outline-hidden text-[#242424]">
                                    <ReactCountryFlag countryCode="mx" svg />
                                    <span className="absolute -inset-1.5" />
                                    <span className="">ES-MX</span>
                                </MenuButton>
                            </div>
                            <MenuItems
                                transition
                                className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 ring-1 shadow-lg ring-black/5 transition focus:outline-hidden data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
                            >
                                <MenuItem>
                                    <a
                                        href="#"
                                        className="block px-4 py-2 text-sm text-gray-700 data-focus:bg-gray-100 data-focus:outline-hidden"
                                    >
                                        EN
                                    </a>
                                </MenuItem>
                            </MenuItems>
                        </Menu>
                        }
                        <a
                            target='_blank'
                            href='https://wa.me/5620081031?text=Hola%20me%20interesa%20saber%20sobre'
                            className="group relative pl-12 py-[3px] focus:outline-hidden hover:bg-white transition-all ease-in-out duration-300"
                        >
                            <svg width="21" height="22" viewBox="0 0 21 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path className='fill-[#1A0262]/70 group-hover:fill-[#1A0262] transition-all ease-in-out duration-300' d="M15.4316 12.6758C15.6921 12.7734 15.8385 12.8711 15.8711 12.9688C15.9362 13.0339 15.9525 13.1803 15.9199 13.4082C15.9199 13.6361 15.8548 13.9128 15.7246 14.2383C15.5944 14.5312 15.334 14.7917 14.9434 15.0195C14.5527 15.2474 14.2109 15.3613 13.918 15.3613C13.7552 15.4264 13.5111 15.459 13.1855 15.459C12.86 15.4264 12.0788 15.1497 10.8418 14.6289C9.53971 13.9779 8.51432 13.1803 7.76562 12.2363C7.04948 11.2923 6.64258 10.7552 6.54492 10.625C6.47982 10.4622 6.30078 10.1204 6.00781 9.59961C5.7474 9.07878 5.61719 8.49284 5.61719 7.8418C5.64974 7.19076 5.77995 6.70247 6.00781 6.37695C6.23568 6.05143 6.43099 5.82357 6.59375 5.69336C6.88672 5.43294 7.13086 5.33529 7.32617 5.40039H7.81445C7.87956 5.40039 7.96094 5.41667 8.05859 5.44922C8.15625 5.48177 8.25391 5.62826 8.35156 5.88867L9.08398 7.8418C9.18164 7.97201 9.18164 8.11849 9.08398 8.28125L8.83984 8.7207L8.40039 9.16016C8.33529 9.22526 8.28646 9.30664 8.25391 9.4043C8.22135 9.4694 8.23763 9.56706 8.30273 9.69727C8.36784 9.82747 8.51432 10.0716 8.74219 10.4297C9.0026 10.7878 9.31185 11.1621 9.66992 11.5527C10.1582 11.9759 10.5814 12.2852 10.9395 12.4805L11.7207 12.8711C11.9486 13.0339 12.1276 13.0176 12.2578 12.8223L13.0879 11.8457C13.1855 11.748 13.2832 11.6992 13.3809 11.6992C13.4785 11.6992 13.5924 11.7155 13.7227 11.748L15.4316 12.6758ZM10.5 0.224609C13.4622 0.289714 15.9199 1.29883 17.873 3.25195C19.8262 5.20508 20.8353 7.66276 20.9004 10.625C20.8353 13.5872 19.8262 16.0449 17.873 17.998C15.9199 19.9512 13.4622 20.9603 10.5 21.0254C8.41667 20.9928 6.5612 20.4557 4.93359 19.4141L0.0996094 21.0254L1.71094 16.1914C0.669271 14.5638 0.132161 12.7083 0.0996094 10.625C0.164714 7.66276 1.17383 5.20508 3.12695 3.25195C5.08008 1.29883 7.53776 0.289714 10.5 0.224609ZM10.5 2.27539C8.1237 2.34049 6.1543 3.1543 4.5918 4.7168C3.0293 6.2793 2.21549 8.2487 2.15039 10.625C2.18294 12.4479 2.6875 14.043 3.66406 15.4102L2.6875 18.4375L5.71484 17.4609C7.08203 18.4375 8.67708 18.9421 10.5 18.9746C12.8763 18.9095 14.8457 18.0957 16.4082 16.5332C17.9707 14.9707 18.7845 13.0013 18.8496 10.625C18.7845 8.2487 17.9707 6.2793 16.4082 4.7168C14.8457 3.1543 12.8763 2.34049 10.5 2.27539Z" fill="white" />
                            </svg>
                        </a>
                    </div>

                </div>
            </div>

            <DisclosurePanel className="sm:hidden">
                <div className="space-y-1 px-2 pt-2 pb-3">
                    {navigation.map((item) => (
                        <DisclosureButton
                            key={item.name}
                            as="a"
                            href={item.href}
                            aria-current={item.current ? 'page' : undefined}
                            className={classNames(
                                item.current ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white',
                                'block rounded-md px-3 py-2 text-base font-medium',
                            )}
                        >
                            {item.name}
                        </DisclosureButton>
                    ))}
                    <a
                        target='_blank'
                        className="mr-6 text-white rounded-4xl bg-[#1A0262] hover:text-black border py-1 px-8 flex items-center w-fit overflow-hidden relative group cursor-pointer"
                        href="https://app.facplus.mx/"
                    >
                        <span className="absolute w-64 h-0 transition-all duration-300 origin-center rotate-45 -translate-x-20 bg-white top-1/2 group-hover:h-64 group-hover:-translate-y-32 ease"></span>
                        <span className="relative text-white transition duration-300 group-hover:text-black ease">Inicia sesión</span>
                    </a>
                </div>
            </DisclosurePanel>
        </Disclosure>
    )
}
export default Header;

import { Inter } from "next/font/google";
import localFont from 'next/font/local'
import "./globals.css";
import "material-symbols"
import Header from "./components/Header";
import Footer from "./components/Footer";

const Inter_font = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const Avenir_font = localFont({ 
  variable: "--font-avenir",
  src: 'fonts/AvenirLTStd-Light.otf' 
})

const Avenir_bold = localFont({ 
  variable: "--font-avenir-bold",
  src: 'fonts/AvenirLTStd-Black.otf' 
})

export const openGraphImage = { images: ['./logo.png'] }
export const metadata = {
  openGraph: {
    ...openGraphImage,
  },
  title: "Blackecco POS",
  description:
    "Simplificamos tus ventas para crecer contigo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${Avenir_font.variable} ${Avenir_bold.variable} ${Inter_font.variable} antialiased`}
      >
        <Header />
        {children}
        <Footer/>
      </body>
    </html>
  );
}

import type { Metadata } from "next"
import { Montserrat, Raleway } from "next/font/google"
import "./globals.css"

const montserrat = Montserrat({
  variable: "--font-main",
  subsets: ["latin"],
  weight: ["300", "800"],
})

const raleway = Raleway({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
})

export const metadata: Metadata = {
  title: "WoodCliff — Carpinteria de primera calidad",
  description: "Tienda de moda, bolsos, carteras y accesorios de diseño",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" data-theme="light" className={`${montserrat.variable} ${raleway.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{
          __html: `(function(){try{var t=localStorage.getItem('atelier_theme');if(t==='dark')document.documentElement.setAttribute('data-theme','dark');}catch(e){}})()`,
        }} />
      </head>
      <body>{children}</body>
    </html>
  )
}

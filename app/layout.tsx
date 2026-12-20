import "./globals.css";import type{Metadata}from"next";import{Plus_Jakarta_Sans}from"next/font/google";
const f=Plus_Jakarta_Sans({subsets:["latin"]});
export const metadata:Metadata={
  title:"Audrey | Portofolio Informatika & Creative Developer",
  description:"Portofolio Audrey Elizabeth Gracesia. Merangkai ide, membangun teknologi. Portfolio in Indonesian and English.",
  icons:{
    icon:"/mascot/stand.webp",
    shortcut:"/mascot/stand.webp",
    apple:"/mascot/stand.webp",
  },
};
export default function L({children}:{children:React.ReactNode}){return <html lang="id"><body className={f.className}>{children}</body></html>}

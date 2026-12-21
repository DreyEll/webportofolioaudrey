import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
const f=Plus_Jakarta_Sans({subsets:["latin"]});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata:Metadata={
  title:"Audrey | Portofolio Informatika & Creative Developer",
  description:"Portofolio Audrey Elizabeth Gracesia. Merangkai ide, membangun teknologi. Portfolio in Indonesian and English.",
  icons:{
    icon:"/icon.png",
    shortcut:"/icon.png",
    apple:"/icon.png",
  },
};
export default function L({children}:{children:React.ReactNode}){return <html lang="id"><body className={f.className}>{children}</body></html>}

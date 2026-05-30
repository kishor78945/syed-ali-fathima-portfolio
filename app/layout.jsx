import { Cormorant_Garamond, Space_Mono } from "next/font/google";
import FlowShaderBackground from "@/components/FlowShaderBackground";
import "./globals.css";

// ONE cinematic serif — used for all editorial / display / body copy.
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-serif",
  display: "swap"
});

// ONE futuristic mono — used for all HUD / signal / interface text.
const mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap"
});

export const metadata = {
  title: "SYED ALI FATHIMA — Entity Archive",
  description:
    "Design dossier of SYED ALI FATHIMA. An entity designing spaces for human emotion. Karpagam Academy of Higher Education.",
  openGraph: {
    title: "SYED ALI FATHIMA — Entity Archive",
    description: "An entity designing spaces for human emotion.",
    type: "website"
  }
};

export const viewport = {
  themeColor: "#040605",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${mono.variable}`}>
      <body className="font-serif antialiased">
        <FlowShaderBackground />
        {children}
      </body>
    </html>
  );
}

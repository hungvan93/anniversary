import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Dancing_Script,
  Quicksand,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const quicksand = Quicksand({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const dancingScript = Dancing_Script({
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vườn Hoa Ký Ức • 11.12",
  description:
    "Cuốn nhật ký kỷ niệm của tụi mình — Tần số 11.12 MHz, 153 khoảnh khắc, lời chúc và bức thư gửi riêng cho em.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#FDF7F2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${cormorant.variable} ${quicksand.variable} ${dancingScript.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#24131B] text-[#3D1F2C] font-sans selection:bg-[#D98A95]/30 selection:text-[#3D1F2C] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

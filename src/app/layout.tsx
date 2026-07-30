import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const roboto = localFont({
  src: [
    {
      path: "../../fonts/roboto/roboto-regular-webfont.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../fonts/roboto/roboto-bold-webfont.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-roboto",
  display: "swap",
});

const montserrat = localFont({
  src: "../../fonts/montserrat/montserrat-bold-webfont.woff2",
  weight: "700",
  variable: "--font-montserrat",
  display: "swap",
});

const muli = localFont({
  src: "../../fonts/muli/muli-regular-webfont.woff2",
  weight: "400",
  variable: "--font-muli",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "NashTech Stories",
    template: "%s | NashTech Stories",
  },
  description:
    "Chuyên trang chia sẻ câu chuyện về công nghệ, thiết kế và hành trình làm nghề.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body
        className={`${roboto.variable} ${montserrat.variable} ${muli.variable}`}
        id="top"
      >
        {children}
      </body>
    </html>
  );
}

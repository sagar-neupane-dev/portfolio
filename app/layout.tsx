import type { Metadata } from "next";
import { Inter} from "next/font/google";
import "./globals.css";
import Particles from "./components/particles";
import LocalFont from "next/font/local";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});
export const metadata: Metadata = {
  title: {
  default: "Sagar Neupane",
    template: "%s  | sagarneupane12.com.np",
  },
  openGraph: {
  description: "Personal website of Sagar Neupane",
   url: "https://sagarneupane12.com.np",
    siteName: "sagarneupane12.com.np",

  },
  icons: {
    shortcut: "/logo.png",
  },
};
const calSans = LocalFont({
  src: "../public/fonts/CalSans-SemiBold.ttf",
  variable: "--font-calsans",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={[inter.variable, calSans.variable].join(" ")}>
      <body
        className={` bg-black ${process.env.NODE_ENV === "development" ? "debug-screens" : undefined
          }`}
      >
        {children}
              <Particles
                className="absolute inset-0 -z-10 animate-fade-in"
                quantity={10}
              />
      </body>
    </html>
  );
}

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CharacterProvider } from "../context/CharacterContext.js";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "D&D 5e Character Builder",
  description: "Create and manage your D&D 5e characters with ease",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <CharacterProvider>
          {children}
        </CharacterProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import ThemeRegistry from "./theme-registry";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter/800.css";

export const metadata: Metadata = {
  title: "Abdelrahman Eldeeb | Frontend Engineer",
  description:
    "Minimal premium portfolio for Abdelrahman Eldeeb — Frontend Engineer (React / Next.js).",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}

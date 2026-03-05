import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Plaster | Integrated Creative Communications Agency",
  description:
    "An integrated communications agency specialising in Tech, Culture and Community. Eclectic swans, paddling furiously since 2001. Bristol, UK.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: '#0a0a0a', cursor: 'none' }} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

import "./globals.css";

export const metadata = {
  title: "Masoumeh Rezaei — Frontend Developer",
  description:
    "Frontend developer specializing in React, Next.js and thoughtful digital experiences.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

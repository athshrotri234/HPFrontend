import "./globals.css";

export const metadata = {
  title: "HP Connect VMS",
  description: "Visitor Management System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

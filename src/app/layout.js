import "./globals.css";
import Navbar from "./components/navbar";

export const metadata = {
  title: "دليل الألوان في التصميم الجرافيكي",
  description: "كورس تعليمي تفاعلي لتعليم الألوان في التصميم الجرافيكي",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}

import type { ReactNode } from "react";
import "./layout.css";
import Header from "./Header";
import Footer from "./Footer";

type MainLayoutProps = { children: ReactNode };

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="site-layout">
      <Header />
      <main className="site-main">{children}</main>
      <Footer />
    </div>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "ETHRAVANE — Research Library",
  description: "An independent space for AI safety research, technical papers and responsible innovation."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteHeader />{children}<footer className="footer"><span>ETHRAVANE</span><span>Research with responsibility.</span><span>© {new Date().getFullYear()}</span></footer></body></html>;
}

import Image from "next/image";
import Link from "next/link";

export function SiteHeader() {
  return <header className="site-header">
    <Link href="/" className="brand"><Image src="/ethravane-mark.png" alt="ETHRAVANE mark" width={42} height={42} priority /><span>ETHRAVANE<small>RESEARCH PORTAL</small></span></Link>
    <nav><Link href="/library">Library</Link><Link href="/submit">Submit research</Link><Link href="/admin">Admin</Link></nav>
  </header>;
}

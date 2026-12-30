import Link from "next/link";
import { Activity, BookOpen, Boxes, Calculator, LayoutDashboard, Library, Settings2 } from "lucide-react";

export function Topbar() {
  return <header className="topbar">
    <Link href="/" className="brand"><span className="brand-mark">E</span><span>ENGINEERING<span style={{color:"#5bd8c9"}}> CLOUD</span></span></Link>
    <nav className="nav"><Link href="/tools">Engineering tools</Link><Link href="/library">Library</Link><Link href="/dashboard">Workspace</Link><Link href="/login">Sign in</Link></nav>
  </header>;
}
export function Workspace({children}:{children:React.ReactNode}) {
  return <><Topbar/><div className="workspace"><aside className="sidebar">
    <div className="side-title">WORKSPACE</div>
    <Link className="side-link" href="/dashboard"><LayoutDashboard size={17}/> Overview</Link>
    <Link className="side-link" href="/tools"><Calculator size={17}/> Calculators</Link>
    <Link className="side-link" href="/library"><Library size={17}/> Engineering library</Link>
    <div className="side-title">MANAGE</div>
    <Link className="side-link" href="/dashboard"><Activity size={17}/> Activity</Link>
    <Link className="side-link" href="/dashboard"><Boxes size={17}/> Projects</Link>
    <Link className="side-link" href="/dashboard"><Settings2 size={17}/> Settings</Link>
  </aside><main className="mainarea">{children}</main></div></>;
}

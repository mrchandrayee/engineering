import Link from "next/link";
import { Workspace } from "@/components/Shell";
import { Activity, ArrowUpRight, BookOpen, Calculator, Layers3 } from "lucide-react";
export default function Dashboard(){
 return <Workspace><div className="eyebrow" style={{color:"#168d83"}}>Your workspace</div><h1 className="page-title">Good to have you here.</h1><p className="muted">Your engineering tools and technical resources, together in one place.</p>
 <div className="statrow"><div className="stat"><span className="muted" style={{fontSize:12}}>Available calculators</span><strong>03</strong><span className="muted" style={{fontSize:12}}>Ready to use</span></div><div className="stat"><span className="muted" style={{fontSize:12}}>Library resources</span><strong>—</strong><span className="muted" style={{fontSize:12}}>Connected to API</span></div><div className="stat"><span className="muted" style={{fontSize:12}}>Recent calculations</span><strong>—</strong><span className="muted" style={{fontSize:12}}>Stored locally in MVP database</span></div></div>
 <div className="section-head"><div><h2 style={{fontSize:22}}>Quick access</h2><p className="muted">Continue with a tool or browse technical resources.</p></div></div>
 <div className="grid3"><Link href="/tools" className="card"><div className="iconbox"><Calculator/></div><h3>Engineering tools</h3><p>Open interpolation, concrete quantity and beam UDL calculators.</p><span className="tag">3 available</span></Link><Link href="/library" className="card"><div className="iconbox"><BookOpen/></div><h3>Engineering library</h3><p>Browse or add PDFs and technical reference materials.</p><span className="tag">Resource centre</span></Link><div className="card"><div className="iconbox"><Activity/></div><h3>Calculation history</h3><p>Calculation records are stored through the backend API.</p><span className="tag">API enabled</span></div></div>
 <div className="notice">MVP note: This dashboard is currently a shared demo workspace. Production user accounts, private calculation ownership and role-based permissions must be added before public launch.</div>
 </Workspace>;
}

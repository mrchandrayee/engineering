import Link from "next/link";
import { Topbar } from "@/components/Shell";
import { ArrowRight, BookOpen, Boxes, Calculator, DraftingCompass, Layers3, ShieldCheck } from "lucide-react";
const features = [
  {icon:Calculator,title:"Engineering calculators",desc:"Use focused tools for everyday engineering calculations, with clear inputs and results.",href:"/tools",tag:"3 tools available"},
  {icon:BookOpen,title:"Technical library",desc:"Keep engineering references, drawings and technical documents organized in one place.",href:"/library",tag:"Resource centre"},
  {icon:Boxes,title:"Your engineering workspace",desc:"A foundation for saved calculations, projects and future team workflows.",href:"/dashboard",tag:"Workspace"},
];
export default function Home(){
 return <><Topbar/><section className="hero"><div className="container">
  <div className="eyebrow">A practical workspace for engineering teams</div>
  <h1>Engineering work, brought into one clear workspace.</h1>
  <p>Explore useful civil and structural engineering tools, organize technical references and keep everyday calculations close at hand — all in your browser.</p>
  <div className="hero-actions"><Link className="btn" href="/tools">Explore engineering tools <ArrowRight size={17}/></Link><Link className="btn secondary" href="/library">Open resource library</Link></div>
  <div style={{display:"flex",gap:22,marginTop:38,color:"#c1d0df",fontSize:12,flexWrap:"wrap"}}><span>✓ Browser-based access</span><span>✓ Practical calculation utilities</span><span>✓ Organized technical resources</span></div>
 </div></section>
 <section className="section"><div className="container"><div className="section-head"><div><div className="eyebrow" style={{color:"#168d83"}}>Platform modules</div><h2>Everything starts with the right tools.</h2></div><span className="muted">Built to expand step by step</span></div>
 <div className="grid3">{features.map((f)=><Link href={f.href} className="card" key={f.title}><div className="iconbox"><f.icon size={21}/></div><span className="tag" style={{marginTop:18}}>{f.tag}</span><h3>{f.title}</h3><p>{f.desc}</p><span style={{display:"inline-flex",gap:8,alignItems:"center",fontWeight:700,fontSize:13,marginTop:8}}>Explore module <ArrowRight size={15}/></span></Link>)}</div></div></section>
 <section className="section" style={{background:"#eaf0f6"}}><div className="container grid2"><div><div className="eyebrow" style={{color:"#168d83"}}>Designed for practical work</div><h2 style={{fontSize:32,letterSpacing:"-.04em"}}>Simple tools today. A broader engineering ecosystem tomorrow.</h2><p className="muted" style={{lineHeight:1.8}}>Start with useful calculators and a curated resource library. Add specialist tools, project workflows and a developer marketplace as the platform grows.</p><Link href="/dashboard" className="btn dark">View workspace <ArrowRight size={16}/></Link></div><div className="card" style={{background:"#14243a",color:"#fff"}}><div className="eyebrow">Built around clarity</div><h3 style={{fontSize:23}}>A focused engineering experience</h3><p style={{color:"#b9c7d7"}}>Clear input forms, readable outputs and transparent assumptions help users understand what each tool does — and what it does not do.</p><div style={{display:"flex",gap:12,alignItems:"center",marginTop:22}}><ShieldCheck color="#5bd8c9"/><span style={{fontSize:13}}>Engineering review remains essential for professional use.</span></div></div></div></section>
 <footer className="footer"><div className="container" style={{display:"flex",justifyContent:"space-between",gap:20,flexWrap:"wrap"}}><span>© 2026 Engineering Cloud. Independent engineering tools platform.</span><span>Built for civil & structural engineering workflows.</span></div></footer></>;
}

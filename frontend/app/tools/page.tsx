import Link from "next/link";
import { Workspace } from "@/components/Shell";
import { ArrowUpRight, Calculator, Ruler, Building2 } from "lucide-react";
const tools=[
 {title:"Linear Interpolation",category:"Mathematics",desc:"Estimate an intermediate value between two known points.",href:"/tools/interpolation",icon:Calculator,meta:"Fast utility"},
 {title:"Concrete Volume Estimator",category:"Quantity estimation",desc:"Estimate rectangular slab, beam or column concrete volume.",href:"/tools/concrete",icon:Ruler,meta:"SI units"},
 {title:"Simply Supported Beam · UDL",category:"Structural analysis",desc:"Calculate reactions, maximum moment and elastic deflection for a basic beam case.",href:"/tools/beam",icon:Building2,meta:"Basic analysis"},
];
export default function Tools(){return <Workspace><div className="eyebrow" style={{color:"#168d83"}}>Tool catalogue</div><h1 className="page-title">Engineering calculators</h1><p className="muted">Focused utilities for common engineering tasks. Each tool shows its assumptions and units.</p><div className="grid3" style={{marginTop:28}}>{tools.map(t=><Link href={t.href} className="card" key={t.title}><div className="iconbox"><t.icon/></div><div style={{marginTop:18}} className="tag">{t.category}</div><h3>{t.title}</h3><p>{t.desc}</p><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:22}}><span className="muted" style={{fontSize:12}}>{t.meta}</span><ArrowUpRight size={18}/></div></Link>)}</div><div className="notice">These initial tools are not a complete structural design suite. Review the assumptions and obtain qualified engineering verification before professional use.</div></Workspace>}

"use client";
import { useState } from "react";
import { API } from "@/lib";

function Field({label,value,onChange,step="any",placeholder}:{label:string;value:string;onChange:(v:string)=>void;step?:string;placeholder?:string}){
 return <div className="field"><label>{label}</label><input type="number" step={step} value={value} placeholder={placeholder||"Enter value"} onChange={e=>onChange(e.target.value)}/></div>;
}
function useCalc(path:string){
 const [result,setResult]=useState<any>(null); const [error,setError]=useState(""); const [loading,setLoading]=useState(false);
 async function run(payload:any){setLoading(true);setError("");setResult(null);try{const r=await fetch(`${API}${path}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});const j=await r.json();if(!r.ok)throw new Error(j.detail||"Calculation failed");setResult(j);}catch(e:any){setError(e.message||"Unable to connect to API");}finally{setLoading(false);}}
 return {result,error,loading,run};
}
function Output({state}:{state:ReturnType<typeof useCalc>}){
 return <>{state.error&&<div className="notice">{state.error}</div>}{state.result&&<div className="result"><div className="eyebrow" style={{color:"#168d83"}}>Calculation result</div><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:15,marginTop:12}}>{Object.entries(state.result.results).map(([k,v])=><div key={k}><div className="muted" style={{fontSize:11}}>{k.replaceAll("_"," ")}</div><strong>{String(v)}</strong></div>)}</div><p className="muted" style={{fontSize:11,marginTop:15}}>Assumptions: {state.result.assumptions.join(" ")}</p></div>}</>;
}
export function InterpolationForm(){
 const [v,s]=useState({x1:"0",y1:"0",x2:"10",y2:"100",x:"5"});const c=useCalc("/api/v1/calculators/interpolation");
 const set=(k:keyof typeof v)=>(n:string)=>s(p=>({...p,[k]:n}));
 return <><div className="card"><h3>Known data points</h3><div className="formgrid"><Field label="X₁" value={v.x1} onChange={set("x1")}/><Field label="Y₁" value={v.y1} onChange={set("y1")}/><Field label="X₂" value={v.x2} onChange={set("x2")}/><Field label="Y₂" value={v.y2} onChange={set("y2")}/></div><Field label="Find Y at X" value={v.x} onChange={set("x")}/><button className="btn" disabled={c.loading} onClick={()=>c.run(Object.fromEntries(Object.entries(v).map(([k,n])=>[k,Number(n)])))}>{c.loading?"Calculating...":"Calculate value"}</button><Output state={c}/></div></>;
}
export function ConcreteForm(){
 const [v,s]=useState({shape:"slab",length_m:"5",width_m:"4",depth_m:"0.15",waste_percent:"5"});const c=useCalc("/api/v1/calculators/concrete");
 const set=(k:keyof typeof v)=>(n:string)=>s(p=>({...p,[k]:n}));
 return <div className="card"><h3>Dimensions & allowance</h3><div className="field"><label>Element type</label><select value={v.shape} onChange={e=>set("shape")(e.target.value)}><option value="slab">Slab</option><option value="beam">Rectangular beam</option><option value="column">Rectangular column</option></select></div><div className="formgrid"><Field label="Length / height (m)" value={v.length_m} onChange={set("length_m")}/><Field label="Width (m)" value={v.width_m} onChange={set("width_m")}/><Field label="Depth / thickness (m)" value={v.depth_m} onChange={set("depth_m")}/><Field label="Waste allowance (%)" value={v.waste_percent} onChange={set("waste_percent")}/></div><button className="btn" disabled={c.loading} onClick={()=>c.run({...v,length_m:Number(v.length_m),width_m:Number(v.width_m),depth_m:Number(v.depth_m),waste_percent:Number(v.waste_percent)})}>{c.loading?"Calculating...":"Estimate volume"}</button><Output state={c}/></div>;
}
export function BeamForm(){
 const [v,s]=useState({span_m:"5",load_kn_m:"10",elastic_modulus_gpa:"200",inertia_cm4:"8000"});const c=useCalc("/api/v1/calculators/beam-udl");
 const set=(k:keyof typeof v)=>(n:string)=>s(p=>({...p,[k]:n}));
 return <div className="card"><h3>Beam properties & loading</h3><div className="formgrid"><Field label="Span (m)" value={v.span_m} onChange={set("span_m")}/><Field label="Full-span UDL (kN/m)" value={v.load_kn_m} onChange={set("load_kn_m")}/><Field label="Elastic modulus (GPa)" value={v.elastic_modulus_gpa} onChange={set("elastic_modulus_gpa")}/><Field label="Second moment of area (cm⁴)" value={v.inertia_cm4} onChange={set("inertia_cm4")}/></div><button className="btn" disabled={c.loading} onClick={()=>c.run(Object.fromEntries(Object.entries(v).map(([k,n])=>[k,Number(n)])))}>{c.loading?"Calculating...":"Run beam calculation"}</button><Output state={c}/><div className="notice">Basic case only: prismatic simply supported beam, constant EI, small deflection and uniformly distributed load over the full span. Not a design code check.</div></div>;
}

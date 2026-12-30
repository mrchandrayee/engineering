"use client";
import { useEffect, useState } from "react";
import { Workspace } from "@/components/Shell";
import { API } from "@/lib";
import { BookOpen, FileText, UploadCloud } from "lucide-react";
type Resource={id:number;title:string;category:string;description:string;filename:string;size_bytes:number;download_url:string};
export default function Library(){
 const [items,setItems]=useState<Resource[]>([]);const [error,setError]=useState("");const [busy,setBusy]=useState(false);
 async function load(){try{const r=await fetch(`${API}/api/v1/library`,{cache:"no-store"});if(!r.ok)throw new Error("Could not load library");setItems(await r.json());}catch(e:any){setError(e.message);}}
 useEffect(()=>{load()},[]);
 async function upload(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setBusy(true);setError("");const form=e.currentTarget;const data=new FormData(form);try{const r=await fetch(`${API}/api/v1/library`,{method:"POST",body:data});const j=await r.json();if(!r.ok)throw new Error(j.detail||"Upload failed");form.reset();await load();}catch(e:any){setError(e.message);}finally{setBusy(false);}}
 return <Workspace><div className="eyebrow" style={{color:"#168d83"}}>Knowledge centre</div><h1 className="page-title">Engineering library</h1><p className="muted">Organize technical references, drawings and approved documents.</p>
 <div className="grid2" style={{marginTop:25,alignItems:"start"}}><div className="card"><div className="iconbox"><UploadCloud/></div><h3>Add a resource</h3><p>Upload PDF, PNG, JPEG or text files. Only upload materials you have permission to share.</p><form onSubmit={upload}><div className="field"><label>Resource title</label><input name="title" required maxLength={200}/></div><div className="field"><label>Category</label><input name="category" defaultValue="Structural Engineering"/></div><div className="field"><label>Description</label><input name="description" maxLength={2000}/></div><div className="field"><label>File</label><input type="file" name="file" required accept=".pdf,.png,.jpg,.jpeg,.txt,application/pdf,image/png,image/jpeg,text/plain"/></div><button className="btn" disabled={busy}>{busy?"Uploading...":"Upload resource"}</button></form>{error&&<div className="notice">{error}</div>}</div>
 <div><div className="section-head"><div><h2 style={{fontSize:22}}>Available resources</h2><p className="muted">Files stored by the platform.</p></div><span className="tag">{items.length} resources</span></div>{items.length===0?<div className="card"><BookOpen color="#168d83"/><h3>No resources yet</h3><p>Upload your first engineering reference from the form.</p></div>:items.map(x=><div className="card" key={x.id} style={{marginBottom:12,display:"flex",gap:14,alignItems:"center"}}><div className="iconbox"><FileText/></div><div style={{flex:1}}><b>{x.title}</b><div className="muted" style={{fontSize:12,marginTop:5}}>{x.category} · {x.filename}</div><p>{x.description}</p><a style={{color:"#168d83",fontWeight:700,fontSize:13}} href={`${API}${x.download_url}`}>Download resource ↗</a></div></div>)}</div></div>
 <div className="notice">MVP note: library uploads are currently available without user authentication. Before production, protect uploads and downloads with admin permissions, private storage and malware scanning.</div>
 </Workspace>;
}

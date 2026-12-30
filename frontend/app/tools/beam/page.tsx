import { Workspace } from "@/components/Shell";
import { BeamForm } from "@/components/CalculatorForms";
export default function Page(){return <Workspace><div className="eyebrow" style={{color:"#168d83"}}>Structural analysis · Basic case</div><h1 className="page-title">Simply supported beam · UDL</h1><p className="muted">Calculate support reactions, maximum bending moment and elastic deflection.</p><div style={{maxWidth:760,marginTop:24}}><BeamForm/></div></Workspace>}

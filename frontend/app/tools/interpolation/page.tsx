import { Workspace } from "@/components/Shell";
import { InterpolationForm } from "@/components/CalculatorForms";
export default function Page(){return <Workspace><div className="eyebrow" style={{color:"#168d83"}}>Mathematics utility</div><h1 className="page-title">Linear interpolation</h1><p className="muted">Find an intermediate value between two known data points.</p><div style={{maxWidth:760,marginTop:24}}><InterpolationForm/></div></Workspace>}

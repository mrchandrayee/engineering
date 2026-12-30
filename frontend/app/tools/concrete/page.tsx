import { Workspace } from "@/components/Shell";
import { ConcreteForm } from "@/components/CalculatorForms";
export default function Page(){return <Workspace><div className="eyebrow" style={{color:"#168d83"}}>Quantity estimation</div><h1 className="page-title">Concrete volume estimator</h1><p className="muted">Estimate concrete volume for simple rectangular elements.</p><div style={{maxWidth:760,marginTop:24}}><ConcreteForm/></div></Workspace>}

import {createRoot} from "react-dom/client";
import {PlayerApp} from "./PlayerApp";
const root=document.getElementById("root");
if(root)createRoot(root).render(<PlayerApp/>);

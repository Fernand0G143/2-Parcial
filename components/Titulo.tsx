
import "@/components/Titulo.css";
import Numero from "@/components/Numero"; 
import Texto from "@/components/Texto";

const Titulo = () => {
  return (
    <div className="titulo">
         <Numero />
         <Texto />
    </div>
  )
}

export default Titulo
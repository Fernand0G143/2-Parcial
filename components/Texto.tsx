import "@/components/Texto.css"
import Image from "next/image"


const Texto = () => {
  return (

        <div className="texto-cont">  
              <div className="texto1">
      Agenda/Topic
    </div>
            <div className="texto2">
      SAAS-0000
    </div>

    <Image 
          src="/Vector.svg"
          alt="icon" 
          width={20} 
          height={20} 
        />
    </div>
  )
}

export default Texto
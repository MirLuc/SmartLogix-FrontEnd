import {useState} from "react";


const Sidebar = () => {
  const [contador, setContador] = useState(0)

  function aumentarContador(){
    setContador((numeroActual) => numeroActual + 1 )
  }

  function reinicioContador(){
    setContador(0)
  }

  return(
    <aside>
      <h2>Sidebar</h2>
      <p>este sidebar regitra la cantidad de click </p>
      
      <div>
        <p>cantidad de click </p>
        <p>{contador}</p>

      </div>
      <div>
      <button
      onClick={aumentarContador}
      className="w-full bg-blue-700 text-white py-2 rounded-lg hover:bg-black transition">
        aumentar
      </button>
      <button
      onClick={reinicioContador}
      className="w-full bg-blue-700 text-white py-5 rounded-lg hover:bg-black transition">
        reinicioContador
      </button>
      </div>
    </aside>
  );
};



export default Sidebar
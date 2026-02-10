import Exercicio1 from "./Componentes/Exercicio1";
import Exercicio2 from "./Componentes/Exercicio2";
import Exercicio3 from "./Componentes/Exercicio3";
import Exercicio4 from "./Componentes/Exercicio4";
import Exercicio5 from "./Componentes/Exercicio5";
import Exercicio6 from "./Componentes/Exercicio6";
import Exercicio7 from "./Componentes/Exercicio7";
import Exercicio8 from "./Componentes/Exercicio8";
import Exercicio9 from "./Componentes/Exercicio9";
import Exercicio10 from "./Componentes/Exercicio10";
import ExercicioTitulo from "./Componentes/ExercicioTitulo";


function App() {
  return (
    <div style={{ padding: "5px", backgroundColor: "#f0f0f0", minHeight: "100vh" ,fontFamily: "Arial, sans-serif" , color: "#333"}}>
      <div >
      <ExercicioTitulo />
      </div>
      
      <Exercicio1 />
      <Exercicio2 />
      <Exercicio3 />
      <Exercicio4 />
      <Exercicio5 />
      <Exercicio6 />
      <Exercicio7 />
      <Exercicio8 />
      <Exercicio9 />
      <Exercicio10 />
    </div>
  );
}

export default App

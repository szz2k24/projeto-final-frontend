import { Routes, Route } from 'react-router-dom';
import PessoaList from "./components/PessoaList1";
import PessoaForm from "./components/PessoaForm";

function App() {
  return (
    <div className="App">
        {/* O componente Routes funciona como um "Switch" de endereços */}
        <Routes>
            {/* Quando a URL for "/", mostramos a lista */}
            <Route path="/" element={<PessoaList />} />
            
            {/* Quando a URL for "/cadastro", mostramos o formulário */}
            <Route path="/cadastro" element={<PessoaForm />} />

            {/* NOVA ROTA: O ":id" avisa ao React que ali vai entrar um número variável */}
            <Route path="/editar/:id" element={<PessoaForm />} />

        </Routes>
    </div>
  );
}

export default App;

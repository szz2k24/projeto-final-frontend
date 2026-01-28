import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

function PessoaList() {
   const [pessoas, setPessoas] = useState([]);
   useEffect(() => {
      
       const carregarPessoas = async () => {
           try {
               const response = await api.get('/api/pessoas');
               setPessoas(response.data);
           } catch (error) {
               console.error("Erro:", error);
               alert("Erro ao carregar a lista de pessoas.");
           }
       };

       carregarPessoas();
   }, []); // O array vazio garante que só rode 1 vez na abertura

   // Função de Excluir
   const excluirPessoa = async (id) => {
       if (confirm("Tem certeza que deseja excluir?")) {
           try {
               await api.delete(`/api/pessoas/${id}`);
               // Atualiza a lista visualmente filtrando o item removido
               // (Não precisamos chamar o back-end de novo)
               setPessoas(pessoas.filter(pessoa => pessoa.id !== id));
           } catch (error) {
               console.error("Erro:", error);
               alert("Erro ao excluir.");
           }
       }
   };

   return (
       <div style={{ padding: '20px' }}>
           <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
               <h2>Lista de Pessoas</h2>
              
               <Link to="/cadastro">
                   <button>+ Novo Cadastro</button>
               </Link>
           </div>
          
           <table border="1" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'center' }}>
               <thead>
                   <tr>
                       <th>Nome</th>
                       <th>CPF</th>
                       <th>Email</th>
                       <th>Ações</th>
                   </tr>
               </thead>
               <tbody>
                   {pessoas.map((pessoa) => (
                       <tr key={pessoa.id}>
                           <td>{pessoa.nome}</td>
                           <td>{pessoa.cpf}</td>
                           <td>{pessoa.email}</td>
                           <td>
                               {/* Botão EDITAR agora é um Link dinâmico */}
    <Link to={`/editar/${pessoa.id}`}>
        <button style={{ marginRight: '5px' }}>Editar</button>
    </Link>

                               <button
                                   onClick={() => excluirPessoa(pessoa.id)}
                                   style={{ backgroundColor: '#ffcccc', cursor: 'pointer' }}
                               >
                                   Excluir
                               </button>
                           </td>
                       </tr>
                   ))}
               </tbody>
           </table>
       </div>
   );
}

export default PessoaList;



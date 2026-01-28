import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom'; // <--- Importamos useParams
import api from '../services/api';

function PessoaForm() {
   const navigate = useNavigate();
   const { id } = useParams(); // <--- Pega o ID da URL (se existir)

   const [pessoa, setPessoa] = useState({
       nome: '', cpf: '', telefone: '', email: '', dataNascimento: ''
   });

   // useEffect: Verifica se estamos editando
   useEffect(() => {
       // Se tiver ID na URL, busca os dados da pessoa
       if (id) {
           api.get(`/api/pessoas/${id}`)
               .then(response => {
                   setPessoa(response.data);
               })
               .catch(error => {
                   alert("Erro ao buscar dados para edição.");
                   navigate('/'); // Volta para home se der erro
                   console.error(error);
               });
       }
   }, [id, navigate]); // Roda sempre que o ID mudar

   const handleChange = (e) => {
       const { name, value } = e.target;
       setPessoa({ ...pessoa, [name]: value });
   };

   const handleSubmit = async (e) => {
       e.preventDefault();
       try {
           if (id) {
               // SE TEM ID -> É EDIÇÃO (PUT)
               await api.put(`/api/pessoas/${id}`, pessoa);
               alert('Atualizado com sucesso!');
           } else {
               // SE NÃO TEM ID -> É CRIAÇÃO (POST)
               await api.post('/api/pessoas', pessoa);
               alert('Cadastrado com sucesso!');
           }
          
           navigate('/'); // Volta para a lista
       } catch (error) {
           console.error(error);
           alert('Erro ao salvar.');
       }
   };

   return (
       <div style={{ padding: '20px', maxWidth: '500px' }}>
           {/* Título muda dinamicamente */}
           <h2>{id ? 'Editar Pessoa' : 'Novo Cadastro'}</h2>
          
           <form onSubmit={handleSubmit}>
             {/* Campo Nome */}
               <div style={{ marginBottom: '10px' }}>
                   <label>Nome:</label><br/>
                   <input
                       type="text"
                       name="nome"
                       value={pessoa.nome}
                       onChange={handleChange}
                       required
                   />
               </div>

               {/* Campo CPF */}
               <div style={{ marginBottom: '10px' }}>
                   <label>CPF:</label><br/>
                   <input
                       type="text"
                       name="cpf"
                       value={pessoa.cpf}
                       onChange={handleChange}
                       required
                   />
               </div>

               {/* Campo Data de Nascimento */}
               <div style={{ marginBottom: '10px' }}>
                   <label>Data de Nascimento:</label><br/>
                   <input
                       type="date"
                       name="dataNascimento"
                       value={pessoa.dataNascimento}
                       onChange={handleChange}
                       required
                   />
               </div>

               {/* Campo Telefone */}
               <div style={{ marginBottom: '10px' }}>
                   <label>Telefone:</label><br/>
                   <input
                       type="text"
                       name="telefone"
                       value={pessoa.telefone}
                       onChange={handleChange}
                   />
               </div>

               {/* Campo Email */}
               <div style={{ marginBottom: '10px' }}>
                   <label>Email:</label><br/>
                   <input
                       type="email"
                       name="email"
                       value={pessoa.email}
                       onChange={handleChange}
                       required
                   />
               </div>
              
             
               <div style={{ marginTop: '20px' }}>
                   <button type="button" onClick={() => navigate('/')} style={{ marginRight: '10px' }}>
                       Cancelar
                   </button>
                   <button type="submit">
                       {id ? 'Salvar Alterações' : 'Cadastrar'}
                   </button>
               </div>
           </form>
       </div>
   );
}

export default PessoaForm;



import { useRecoilState } from 'recoil';
import { listaTarefasState } from '../atoms/tarefasAtoms';

export function TarefaItem({ tarefa }) {
  // useRecoilState para ler e alterar a lista de tarefas
  const [listaTarefas, setListaTarefas] = useRecoilState(listaTarefasState);

  const removerTarefa = () => {
    // Cria uma nova lista sem a tarefa a ser removida
    const novaLista = listaTarefas.filter((item) => item.id !== tarefa.id);
    setListaTarefas(novaLista);
  };

  const alternarConclusao = () => {
    // Mapeia a lista para encontrar e alternar o status da tarefa
    const novaLista = listaTarefas.map((item) =>
      item.id === tarefa.id ? { ...item, isConcluida: !item.isConcluida } : item
    );
    setListaTarefas(novaLista);
  };

  return (
    <div style={{ textDecoration: tarefa.isConcluida ? 'line-through' : 'none' }}>
      {tarefa.texto}
      <button onClick={alternarConclusao}>
        {tarefa.isConcluida ? 'Desmarcar' : 'Concluir'}
      </button>
      <button onClick={removerTarefa}>Remover</button>
    </div>
  );
}
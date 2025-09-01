import { selector } from 'recoil';
import { listaTarefasState, filtroTarefasState } from '../atoms/tarefasAtoms';

// Seletor para filtrar as tarefas
export const listaTarefasFiltradaState = selector({
  key: 'listaTarefasFiltradaState',
  get: ({ get }) => {
    // Pega o valor do átomo da lista de tarefas e do átomo do filtro
    const lista = get(listaTarefasState);
    const filtro = get(filtroTarefasState);

    // Retorna a lista de tarefas com base no filtro
    switch (filtro) {
      case 'concluidas':
        return lista.filter((tarefa) => tarefa.isConcluida);
      case 'pendentes':
        return lista.filter((tarefa) => !tarefa.isConcluida);
      default:
        return lista; // Se o filtro for 'todas' ou outro valor, retorna a lista completa
    }
  },
});
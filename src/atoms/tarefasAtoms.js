import { atom } from 'recoil';

// Átomo para a lista de tarefas
export const listaTarefasState = atom({
  key: 'listaTarefasState',
  default: [], // Valor inicial: uma lista vazia de tarefas
});

// Átomo para o estado do filtro
export const filtroTarefasState = atom({
  key: 'filtroTarefasState',
  default: 'todas', // Valor inicial: mostrar todas as tarefas
});
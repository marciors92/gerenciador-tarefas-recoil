import { useRecoilValue } from 'recoil';
import { TarefaItem } from './TarefaItem';
import { listaTarefasFiltradaState } from '../selectors/tarefasSelectors';

export function ListaTarefas() {
  // useRecoilValue para apenas ler o valor do seletor, sem poder alterá-lo
  const listaTarefas = useRecoilValue(listaTarefasFiltradaState);

  return (
    <div>
      {listaTarefas.map((tarefa) => (
        <TarefaItem key={tarefa.id} tarefa={tarefa} />
      ))}
    </div>
  );
}
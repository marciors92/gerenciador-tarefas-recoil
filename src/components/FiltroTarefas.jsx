import { useRecoilState } from 'recoil';
import { filtroTarefasState } from '../atoms/tarefasAtoms';

export function FiltroTarefas() {
  // useRecoilState permite ler e alterar o estado do filtro
  const [filtro, setFiltro] = useRecoilState(filtroTarefasState);

  const atualizarFiltro = (e) => {
    setFiltro(e.target.value); // Altera o valor do filtro no estado global
  };

  return (
    <div>
      Filtro:
      <select value={filtro} onChange={atualizarFiltro}>
        <option value="todas">Todas</option>
        <option value="concluidas">Concluídas</option>
        <option value="pendentes">Pendentes</option>
      </select>
    </div>
  );
}
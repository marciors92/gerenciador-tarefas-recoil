import { FormularioTarefa } from './components/FormularioTarefa';
import { FiltroTarefas } from './components/FiltroTarefas';
import { ListaTarefas } from './components/ListaTarefas';

export function App() {
  return (
    <div style={{ fontFamily: 'sans-serif', padding: '20px' }}>
      <h1>Minhas Tarefas</h1>
      <FormularioTarefa />
      <br />
      <FiltroTarefas />
      <br />
      <ListaTarefas />
    </div>
  );
}
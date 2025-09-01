import { useState } from 'react';
import { useSetRecoilState } from 'recoil';
import { v4 as uuidv4 } from 'uuid';
import { listaTarefasState } from '../atoms/tarefasAtoms';

export function FormularioTarefa() {
  const [textoTarefa, setTextoTarefa] = useState('');
  // useSetRecoilState só permite alterar o estado, não lê o valor
  const setListaTarefas = useSetRecoilState(listaTarefasState);

  const adicionarTarefa = (e) => {
    e.preventDefault();
    if (textoTarefa.trim() === '') return;

    // Adiciona a nova tarefa ao estado global
    setListaTarefas((tarefasAntigas) => [
      ...tarefasAntigas,
      {
        id: uuidv4(),
        texto: textoTarefa,
        isConcluida: false,
      },
    ]);
    setTextoTarefa(''); // Limpa o campo de texto
  };

  return (
    <form onSubmit={adicionarTarefa}>
      <input
        type="text"
        value={textoTarefa}
        onChange={(e) => setTextoTarefa(e.target.value)}
        placeholder="Adicione uma nova tarefa"
      />
      <button type="submit">Adicionar</button>
    </form>
  );
}
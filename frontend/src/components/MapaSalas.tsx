import { SALAS } from '../data/acervo';
import type { Obra } from '../types/dominio';

// Planta esquematica do museu: mostra as salas e numera-as pela ordem do roteiro.
// Nota: a disposicao real das salas do MNSR esta por confirmar.
interface Props {
  obras: Obra[];
}

export default function MapaSalas({ obras }: Props) {
  // Ordem em que cada sala aparece no roteiro (1, 2, 3...).
  const ordem = [...new Set(obras.map((o) => o.salaId))];

  return (
    <ul className="mapa" aria-label="Mapa das salas do roteiro">
      {SALAS.map((sala) => {
        const passo = ordem.indexOf(sala.id) + 1;
        const noRoteiro = passo > 0;
        return (
          <li key={sala.id} className={noRoteiro ? 'mapa__sala mapa__sala--ativa' : 'mapa__sala'}>
            <span>{sala.nome}</span>
            {noRoteiro && <strong aria-label={`Passo ${passo}`}>{passo}</strong>}
          </li>
        );
      })}
    </ul>
  );
}
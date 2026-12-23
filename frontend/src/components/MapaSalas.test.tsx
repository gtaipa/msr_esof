import { render, screen } from '@testing-library/react';
import type { Obra } from '../types/dominio';
import MapaSalas from './MapaSalas';

const obra = (id: string, salaId: string): Obra => ({
  id, titulo: id, autor: 'x', tema: 'pintura', salaId, minutos: 5, pontos: 10,
});

describe('MapaSalas', () => {
  it('mostra todas as salas do museu', () => {
    render(<MapaSalas obras={[]} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
  });

  it('numera as salas pela ordem do roteiro e conta cada sala uma vez', () => {
    render(<MapaSalas obras={[obra('a', 's3'), obra('b', 's3'), obra('c', 's1')]} />);
    expect(screen.getByLabelText('Passo 1').closest('li')).toHaveTextContent('Sala 3');
    expect(screen.getByLabelText('Passo 2').closest('li')).toHaveTextContent('Sala 1');
    expect(screen.queryByLabelText('Passo 3')).not.toBeInTheDocument();
  });

  it('destaca so as salas que fazem parte do roteiro', () => {
    render(<MapaSalas obras={[obra('a', 's2')]} />);
    expect(screen.getByText('Sala 2').closest('li')).toHaveClass('mapa__sala--ativa');
    expect(screen.getByText('Sala 4').closest('li')).not.toHaveClass('mapa__sala--ativa');
  });
});
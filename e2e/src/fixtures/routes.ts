export const topics: Record<string, string> = {
  Escultura: 'escultura', Pintura: 'pintura', 'Artes Decorativas': 'artes-decorativas',
};

// Independent expectations for the demo collection. Do not call the app's generator.
export const titles: Record<string, string> = {
  o1: 'O Desterro', o2: 'Flor Agreste', o3: 'Escultura (exemplo A)',
  o4: 'Pintura (exemplo A)', o5: 'Pintura (exemplo B)', o6: 'Pintura (exemplo C)',
  o7: 'Cerâmica (exemplo A)', o8: 'Ourivesaria (exemplo A)',
};

export function response(tempo: number, tema: string, empty: boolean) {
  const works = [
    { id: 'a', titulo: 'Luz', salaId: 's4', minutos: 8 },
    { id: 'b', titulo: 'Mar', salaId: 's1', minutos: 10 },
  ];
  return {
    id: 'mock', nome: 'Percurso especial', tempo, minutosTotais: empty ? 0 : 21,
    obras: empty ? [] : works.map(work => ({ ...work, tema, autor: 'Museu', pontos: 10 })),
  };
}

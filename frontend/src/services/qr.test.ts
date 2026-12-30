import { readQrCode } from './qr';

const works = new Set(['o1', 'o2']);
const badFormat = { valido: false, motivo: 'formato' };

describe('US-02: validação do QR Code', () => {
  it('cenário 1: aceita o código de uma obra que existe', () => {
    expect(readQrCode('MNSR:OBRA:o1', works)).toEqual({ valido: true, obraId: 'o1' });
  });

  it('ignora espaços e mudanças de linha à volta do código', () => {
    expect(readQrCode('  MNSR:OBRA:o2\n', works)).toEqual({ valido: true, obraId: 'o2' });
  });

  it('cenário 2: rejeita um texto que não é um código do museu', () => {
    expect(readQrCode('https://exemplo.pt', works)).toEqual(badFormat);
    expect(readQrCode('', works)).toEqual(badFormat);
  });

  it('cenário 2: rejeita um código sem o id da obra', () => {
    expect(readQrCode('MNSR:OBRA:', works)).toEqual(badFormat);
  });

  it('cenário 2: rejeita um código com texto a mais', () => {
    expect(readQrCode('MNSR:OBRA:o1:xyz', works)).toEqual(badFormat);
  });

  it('cenário 2: rejeita uma obra que não existe', () => {
    expect(readQrCode('MNSR:OBRA:o99', works)).toEqual({ valido: false, motivo: 'desconhecido' });
  });
});

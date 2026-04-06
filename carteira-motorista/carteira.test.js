const verificarCarteira = require('./carteira');

test('Maior ou igual a 18 pode dirigir', () => {
  expect(verificarCarteira(18)).toEqual({ podedirigir: true });
});

test('Menor que 18 não pode dirigir', () => {
  expect(verificarCarteira(17)).toEqual({ podedirigir: false });
});
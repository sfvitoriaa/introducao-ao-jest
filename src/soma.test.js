const soma = require('./soma');

describe('Função soma', () => {
    // test('Deve retornar 5 ao somar 2 e 3', () => {
    //     expect(soma(2, 3)).toBe(5);
    // });

    test('Deverá retornar 5 para 2 + 3 = 5', () => {
        expect(soma(2, 3)).toBe(5)
    })
    test('Deve retornar false caso não seja possivel realizar a soma', () => {
        expect(soma(2, null)).toBe(false)

    })
});

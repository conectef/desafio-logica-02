const { somarDoisNumeros } = require('../src/calculadora');
const { expect } = require('chai');

describe('Testes da Função de Soma', function () {
    it('A função deve ser capaz de somar dois números nulos', function (){
        const resultadoDaSoma = somarDoisNumeros(0, 0);
        expect(resultadoDaSoma).to.equal(0);
    });

    it('A função deve ser capaz de somar dois números negativos', function (){
        const resultadoDaSoma = somarDoisNumeros(-15, -20);
        expect(resultadoDaSoma).to.equal(-35);
    });
});
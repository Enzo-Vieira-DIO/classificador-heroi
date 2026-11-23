const { classificarNivel } = require('./index.js');

const testCases = [
  { nome: 'Aragorn', xp: 500, expected: 'Ferro' },
  { nome: 'Legolas', xp: 1500, expected: 'Bronze' },
  { nome: 'Gandalf', xp: 3500, expected: 'Prata' },
  { nome: 'Frodo', xp: 6000, expected: 'Ouro' },
  { nome: 'Galadriel', xp: 7500, expected: 'Platina' },
  { nome: 'Elrond', xp: 8500, expected: 'Ascendente' },
  { nome: 'Sauron', xp: 9500, expected: 'Imortal' },
  { nome: 'Morgoth', xp: 15000, expected: 'Radiante' },
  { nome: 'Teste', xp: 1000, expected: 'Ferro' },
  { nome: 'Teste', xp: 1001, expected: 'Bronze' },
  { nome: 'Teste', xp: 10000, expected: 'Imortal' },
  { nome: 'Teste', xp: 10001, expected: 'Radiante' },
];

console.log('=== Executando Testes ===\n');

let passed = 0;
let failed = 0;

testCases.forEach(({ nome, xp, expected }) => {
  const result = classificarNivel(xp);
  const status = result === expected ? '✓ PASS' : '✗ FAIL';
  if (result === expected) passed++;
  else failed++;
  console.log(`${status} | ${nome} (XP: ${xp}) => ${result} (esperado: ${expected})`);
});

console.log(`\n=== Resultado: ${passed} passed, ${failed} failed ===`);

if (failed > 0) process.exit(1);
const prompt = require('prompt-sync')();

function classificarNivel(xp) {
  if (xp <= 1000) return 'Ferro';
  else if (xp <= 2000) return 'Bronze';
  else if (xp <= 5000) return 'Prata';
  else if (xp <= 7000) return 'Ouro';
  else if (xp <= 8000) return 'Platina';
  else if (xp <= 9000) return 'Ascendente';
  else if (xp <= 10000) return 'Imortal';
  else return 'Radiante';
}

function validarEntrada(nome, xp) {
  if (!nome || nome.trim() === '') {
    throw new Error('Nome do herói não pode ser vazio');
  }
  if (isNaN(xp) || xp < 0) {
    throw new Error('XP deve ser um número não negativo');
  }
}

function main() {
  console.log('=== Classificador de Nível de Herói ===\n');

  const nome = prompt('Digite o nome do herói: ');
  const xpInput = prompt('Digite a quantidade de XP: ');
  const xp = Number(xpInput);

  try {
    validarEntrada(nome, xp);
    const nivel = classificarNivel(xp);
    console.log(`\nO Herói **${nome.trim()}** está no nível **${nivel}**`);
  } catch (error) {
    console.error(`\nErro: ${error.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { classificarNivel };
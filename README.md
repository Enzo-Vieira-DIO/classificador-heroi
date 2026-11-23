# Classificador de Nível de Herói

Desafio prático final do Módulo 4 (Controle) do curso **Formação Lógica de Programação** da DIO.

## Descrição

Programa em JavaScript (Node.js) que classifica o nível de um herói baseado na quantidade de experiência (XP).

## Tabela de Classificação

| XP | Nível |
|----|-------|
| 0 - 1000 | Ferro |
| 1001 - 2000 | Bronze |
| 2001 - 5000 | Prata |
| 5001 - 7000 | Ouro |
| 7001 - 8000 | Platina |
| 8001 - 9000 | Ascendente |
| 9001 - 10000 | Imortal |
| 10001+ | Radiante |

## Pré-requisitos

- Node.js instalado (versão 14+ recomendada)
- npm (geralmente vem com Node.js)

## Instalação

```bash
# Clone o repositório
git clone <url-do-repositorio>

# Entre no diretório
cd classificador-heroi

# Instale as dependências
npm install
```

## Como Executar

```bash
npm start
# ou
node index.js
```

## Exemplo de Uso

```bash
$ node index.js
=== Classificador de Nível de Herói ===

Digite o nome do herói: Aragorn
Digite a quantidade de XP: 500

O Herói **Aragorn** está no nível **Ferro**
```

## Casos de Teste

| Nome | XP | Saída Esperada |
|------|-----|----------------|
| Aragorn | 500 | O Herói **Aragorn** está no nível **Ferro** |
| Legolas | 1500 | O Herói **Legolas** está no nível **Bronze** |
| Gandalf | 3500 | O Herói **Gandalf** está no nível **Prata** |
| Frodo | 6000 | O Herói **Frodo** está no nível **Ouro** |
| Galadriel | 7500 | O Herói **Galadriel** está no nível **Platina** |
| Elrond | 8500 | O Herói **Elrond** está no nível **Ascendente** |
| Sauron | 9500 | O Herói **Sauron** está no nível **Imortal** |
| Morgoth | 15000 | O Herói **Morgoth** está no nível **Radiante** |

## Validações

- Nome não pode ser vazio
- XP deve ser um número não negativo

## Tecnologias

- JavaScript (Node.js)
- prompt-sync (entrada de dados)

## Licença

MIT
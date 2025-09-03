# Compilador Matemático (Nearley + Vite + React)

Visualizador/compilador de expressões matemáticas usando Nearley, com interface em React (Vite). A gramática aceita números decimais, negativos, variáveis, constantes, funções com múltiplos argumentos, parênteses e operadores com precedência adequada, incluindo exponenciação (associativa à direita).

## Funcionalidades
- Números inteiros e decimais (ex.: `42`, `3.1415`, `.5`)
- Sinais/unários: `+x`, `-x`
- Variáveis e identificadores (ex.: `x`, `taxa1`)
- Constantes: `pi`, `e`
- Funções com 1+ argumentos: `sin(x)`, `max(a, b, c)`, `sqrt(2)`
- Parênteses para agrupamento
- Operadores e precedência:
  - Potência: `^` (associatividade à direita, ex.: `2^3^2 = 2^(3^2)`)
  - Multiplicação, divisão e módulo: `*`, `/`, `%`
  - Soma e subtração: `+`, `-`

> Observação: Operadores de comparação/lógicos (>, <, >=, <=, ==, !=, &&, ||) ainda não estão implementados.

## Estrutura do projeto
- `src/grammar/grammar.ne`: gramática Nearley (fonte de verdade)
- `src/grammar/grammar.js`: artefato compilado (UMD) exposto como `globalThis.grammar`
- `src/parser.ts`: cria o parser Nearley e consome `globalThis.grammar`
- `src/App.tsx`: UI para inserir/visualizar expressões

## Pré‑requisitos
- Node.js 18+
- npm 9+

## Instalação
```powershell
npm install
```

## Desenvolvimento (hot reload)
Sempre que alterar a gramática (`.ne`), recompile para gerar `grammar.js`.

```powershell
# 1) Recompilar a gramática quando editar src/grammar/grammar.ne
npm run compile:grammar

# 2) Subir o servidor de desenvolvimento (Vite)

```

Por padrão o Vite sobe em http://localhost:5173 (se a porta estiver ocupada, ele escolhe outra).

## Build e preview
```powershell
npm run build
npm run preview
```

## Editando a gramática Nearley
- Edite `src/grammar/grammar.ne`.
- Este projeto, por simplicidade, NÃO usa `moo` no runtime. A gramática usa literais/classes.
- A compilação gera `src/grammar/grammar.js` no formato UMD, disponibilizando `globalThis.grammar`.
- O `src/parser.ts` importa `./grammar/grammar.js` por efeito colateral e constrói o parser com `nearley.Grammar.fromCompiled((globalThis as any).grammar)`.

Se você esquecer de recompilar após mudar a gramática, o app continuará usando a versão anterior de `grammar.js`.

## Exemplos de expressões válidas
- `-3.5 + 2 * (x - 1)`
- `2^3^2`
- `sqrt(2) + sin(pi/2)`
- `max(1, 2, 3*4, min(7, 8))`
- `a*b + c/d - e%f`

## Scripts úteis
- `npm run compile:grammar` — compila `grammar.ne` para `grammar.js` (rodado automaticamente em `predev`/`prebuild`)
- `npm run dev` — inicia o servidor Vite com HMR
- `npm run build` — build de produção (TypeScript + Vite)
- `npm run preview` — serve o build localmente

## Solução de problemas
- “does not provide an export named 'default'” ao importar a gramática:
  - Use import por efeito colateral de `src/grammar/grammar.js` e leia `globalThis.grammar` (já configurado em `src/parser.ts`).
- “lexer is not defined”:
  - A gramática atual não usa `moo`; certifique-se de ter recompilado `grammar.ne` para `grammar.js` atualizado.
- “Cannot add property Lexer, object is not extensible”:
  - Não tente mutar o objeto compilado. O projeto já evita isso usando UMD + `globalThis`.

## Próximos passos sugeridos
- Adicionar operadores de comparação/lógicos (`>`, `<`, `>=`, `<=`, `==`, `!=`, `&&`, `||`) com precedência adequada
- Implementar um avaliador/interpretador do AST com ambiente de variáveis e funções
- Melhorar mensagens de erro (localização/colunas)
- Testes automatizados para a gramática e para o parser
- Opcional: reintroduzir `moo` para um lexer mais claro e performático (com estratégia de build compatível com ESM)

## Licença
MIT © 2025 soneylegal

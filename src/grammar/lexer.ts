import moo from 'moo';

export const lexer = moo.compile({
  ws:         /[ \t]+/,
  nl:         { match: /\n/, lineBreaks: true },
  lparen:     '(',
  rparen:     ')',
  comma:      ',',
  plus:       '+',
  minus:      '-',
  times:      '*',
  divide:     '/',
  mod:        '%',
  pow:        '^',
  eq:         '==',
  neq:        '!=',
  lte:        '<=',
  gte:        '>=',
  lt:         '<',
  gt:         '>',
  number:     /(?:[0-9]*\.[0-9]+)|(?:[0-9]+\.?)/,
  function_name: [
    'sin', 'cos', 'tan', 'log', 'ln', 'sqrt', 'abs',
    'floor', 'ceil', 'round', 'max', 'min', 'pow'
  ],
  constant: ['pi', 'e'],
  identifier: /[a-zA-Z_][a-zA-Z0-9_]*/,
});




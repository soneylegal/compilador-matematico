

# Gramática para fórmulas matemáticas avançadas (sem lexer externo)
main -> _ expression _ {% (d) => d[1] %}

# Expressões com precedência (da menor para maior)
expression -> comparison {% id %}

# Adição e subtração
comparison -> comparison _ ("+" | "-") _ term {% (d) => ({
    type: 'binary_op',
    operator: d[2][0],
    left: d[0],
    right: d[4]
}) %}
comparison -> term {% id %}

# Multiplicação, divisão e módulo
term -> term _ ("*" | "/" | "%") _ power {% (d) => ({
    type: 'binary_op',
    operator: d[2][0],
    left: d[0],
    right: d[4]
}) %}
term -> power {% id %}

# Exponenciação (associativa à direita)
power -> factor _ "^" _ power {% (d) => ({
    type: 'binary_op',
    operator: '^',
    left: d[0],
    right: d[4]
}) %}
power -> factor {% id %}

# Fatores: números, variáveis, funções, expressões parentizadas
factor -> number {% (d) => ({
    type: 'number',
    value: parseFloat(d[0])
}) %}
factor -> constant {% id %}
factor -> variable {% id %}
factor -> function_call {% id %}
factor -> "(" _ expression _ ")" {% (d) => d[2] %}
factor -> "-" _ factor {% (d) => ({
    type: 'unary_op',
    operator: '-',
    operand: d[2]
}) %}
factor -> "+" _ factor {% (d) => d[2] %}

# Constantes matemáticas
constant -> "pi" {% (d) => ({
    type: 'constant',
    name: 'pi',
    value: Math.PI
}) %}
constant -> "e" {% (d) => ({
    type: 'constant',
    name: 'e',
    value: Math.E
}) %}

# Variáveis
variable -> [a-zA-Z] [a-zA-Z0-9_]:* {% (d) => ({
    type: 'variable',
    name: d[0] + d[1].join('')
}) %}

# Chamadas de função
function_call -> function_name "(" _ argument_list _ ")" {% (d) => ({
    type: 'function_call',
    name: d[0],
    arguments: d[3]
}) %}

function_call -> function_name "(" _ ")" {% (d) => ({
    type: 'function_call',
    name: d[0],
    arguments: []
}) %}

# Nomes de funções matemáticas
function_name -> "sin" {% id %}
           | "cos" {% id %}
           | "tan" {% id %}
           | "log" {% id %}
           | "ln" {% id %}
           | "sqrt" {% id %}
           | "abs" {% id %}
           | "floor" {% id %}
           | "ceil" {% id %}
           | "round" {% id %}
           | "max" {% id %}
           | "min" {% id %}
           | "pow" {% id %}

# Lista de argumentos separados por vírgula
argument_list -> expression _ "," _ argument_list {% (d) => [d[0], ...d[4]] %}
argument_list -> expression {% (d) => [d[0]] %}

# Números (inteiros e decimais)
number -> [0-9]:+ "." [0-9]:+ {% (d) => d[0].join('') + d[1] + d[2].join('') %}
number -> [0-9]:+ {% (d) => d[0].join('') %}

# Espaços em branco
_ -> [ \t\n\r]:* {% () => null %}


// Generated automatically by nearley, version 2.20.1
// http://github.com/Hardmath123/nearley
(function () {
function id(x) { return x[0]; }
 
// Import do lexer em runtime (compatível com CJS gerado pelo nearley)
const { lexer } = require('./lexer');
var grammar = {
    Lexer: lexer,
    ParserRules: [
    {"name": "main", "symbols": ["_", "expression", "_"], "postprocess": (d) => d[1]},
    {"name": "expression", "symbols": ["comparison"], "postprocess": id},
    {"name": "comparison$subexpression$1", "symbols": [(lexer.has("plus") ? {type: "plus"} : plus)]},
    {"name": "comparison$subexpression$1", "symbols": [(lexer.has("minus") ? {type: "minus"} : minus)]},
    {"name": "comparison", "symbols": ["comparison", "_", "comparison$subexpression$1", "_", "term"], "postprocess":  (d) => ({
            type: 'binary_op',
            operator: d[2][0].value,
            left: d[0],
            right: d[4]
        }) },
    {"name": "comparison", "symbols": ["term"], "postprocess": id},
    {"name": "term$subexpression$1", "symbols": [(lexer.has("times") ? {type: "times"} : times)]},
    {"name": "term$subexpression$1", "symbols": [(lexer.has("divide") ? {type: "divide"} : divide)]},
    {"name": "term$subexpression$1", "symbols": [(lexer.has("mod") ? {type: "mod"} : mod)]},
    {"name": "term", "symbols": ["term", "_", "term$subexpression$1", "_", "power"], "postprocess":  (d) => ({
            type: 'binary_op',
            operator: d[2][0].value,
            left: d[0],
            right: d[4]
        }) },
    {"name": "term", "symbols": ["power"], "postprocess": id},
    {"name": "power", "symbols": ["factor", "_", (lexer.has("pow") ? {type: "pow"} : pow), "_", "power"], "postprocess":  (d) => ({
            type: 'binary_op',
            operator: '^',
            left: d[0],
            right: d[4]
        }) },
    {"name": "power", "symbols": ["factor"], "postprocess": id},
    {"name": "factor", "symbols": [(lexer.has("number") ? {type: "number"} : number)], "postprocess":  (d) => ({
            type: 'number',
            value: parseFloat(d[0].value)
        }) },
    {"name": "factor", "symbols": ["constant"], "postprocess": id},
    {"name": "factor", "symbols": ["variable"], "postprocess": id},
    {"name": "factor", "symbols": ["function_call"], "postprocess": id},
    {"name": "factor", "symbols": [(lexer.has("lparen") ? {type: "lparen"} : lparen), "_", "expression", "_", (lexer.has("rparen") ? {type: "rparen"} : rparen)], "postprocess": (d) => d[2]},
    {"name": "factor", "symbols": [(lexer.has("minus") ? {type: "minus"} : minus), "_", "factor"], "postprocess":  (d) => ({
            type: 'unary_op',
            operator: '-',
            operand: d[2]
        }) },
    {"name": "factor", "symbols": [(lexer.has("plus") ? {type: "plus"} : plus), "_", "factor"], "postprocess": (d) => d[2]},
    {"name": "constant", "symbols": [(lexer.has("constant") ? {type: "constant"} : constant)], "postprocess":  (d) => ({
            type: 'constant',
            name: d[0].value,
            value: d[0].value === 'pi' ? Math.PI : Math.E
        }) },
    {"name": "variable", "symbols": [(lexer.has("identifier") ? {type: "identifier"} : identifier)], "postprocess":  (d) => ({
            type: 'variable',
            name: d[0].value
        }) },
    {"name": "function_call", "symbols": [(lexer.has("function_name") ? {type: "function_name"} : function_name), (lexer.has("lparen") ? {type: "lparen"} : lparen), "_", "argument_list", "_", (lexer.has("rparen") ? {type: "rparen"} : rparen)], "postprocess":  (d) => ({
            type: 'function_call',
            name: d[0].value,
            arguments: d[3]
        }) },
    {"name": "function_call", "symbols": [(lexer.has("function_name") ? {type: "function_name"} : function_name), (lexer.has("lparen") ? {type: "lparen"} : lparen), "_", (lexer.has("rparen") ? {type: "rparen"} : rparen)], "postprocess":  (d) => ({
            type: 'function_call',
            name: d[0].value,
            arguments: []
        }) },
    {"name": "argument_list", "symbols": ["expression", "_", (lexer.has("comma") ? {type: "comma"} : comma), "_", "argument_list"], "postprocess": (d) => [d[0], ...d[4]]},
    {"name": "argument_list", "symbols": ["expression"], "postprocess": (d) => [d[0]]},
    {"name": "_$ebnf$1", "symbols": []},
    {"name": "_$ebnf$1", "symbols": ["_$ebnf$1", (lexer.has("ws") ? {type: "ws"} : ws)], "postprocess": function arrpush(d) {return d[0].concat([d[1]]);}},
    {"name": "_", "symbols": ["_$ebnf$1"], "postprocess": () => null}
]
  , ParserStart: "main"
}
if (typeof module !== 'undefined'&& typeof module.exports !== 'undefined') {
   module.exports = grammar;
} else {
   window.grammar = grammar;
}
})();

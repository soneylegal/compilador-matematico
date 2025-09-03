// Generated automatically by nearley, version 2.20.1
// http://github.com/Hardmath123/nearley
(function () {
function id(x) { return x[0]; }
var grammar = {
    Lexer: undefined,
    ParserRules: [
    {"name": "main", "symbols": ["_", "expression", "_"], "postprocess": (d) => d[1]},
    {"name": "expression", "symbols": ["comparison"], "postprocess": id},
    {"name": "comparison$subexpression$1", "symbols": [{"literal":"+"}]},
    {"name": "comparison$subexpression$1", "symbols": [{"literal":"-"}]},
    {"name": "comparison", "symbols": ["comparison", "_", "comparison$subexpression$1", "_", "term"], "postprocess":  (d) => ({
            type: 'binary_op',
            operator: d[2][0],
            left: d[0],
            right: d[4]
        }) },
    {"name": "comparison", "symbols": ["term"], "postprocess": id},
    {"name": "term$subexpression$1", "symbols": [{"literal":"*"}]},
    {"name": "term$subexpression$1", "symbols": [{"literal":"/"}]},
    {"name": "term$subexpression$1", "symbols": [{"literal":"%"}]},
    {"name": "term", "symbols": ["term", "_", "term$subexpression$1", "_", "power"], "postprocess":  (d) => ({
            type: 'binary_op',
            operator: d[2][0],
            left: d[0],
            right: d[4]
        }) },
    {"name": "term", "symbols": ["power"], "postprocess": id},
    {"name": "power", "symbols": ["factor", "_", {"literal":"^"}, "_", "power"], "postprocess":  (d) => ({
            type: 'binary_op',
            operator: '^',
            left: d[0],
            right: d[4]
        }) },
    {"name": "power", "symbols": ["factor"], "postprocess": id},
    {"name": "factor", "symbols": ["number"], "postprocess":  (d) => ({
            type: 'number',
            value: parseFloat(d[0])
        }) },
    {"name": "factor", "symbols": ["constant"], "postprocess": id},
    {"name": "factor", "symbols": ["variable"], "postprocess": id},
    {"name": "factor", "symbols": ["function_call"], "postprocess": id},
    {"name": "factor", "symbols": [{"literal":"("}, "_", "expression", "_", {"literal":")"}], "postprocess": (d) => d[2]},
    {"name": "factor", "symbols": [{"literal":"-"}, "_", "factor"], "postprocess":  (d) => ({
            type: 'unary_op',
            operator: '-',
            operand: d[2]
        }) },
    {"name": "factor", "symbols": [{"literal":"+"}, "_", "factor"], "postprocess": (d) => d[2]},
    {"name": "constant$string$1", "symbols": [{"literal":"p"}, {"literal":"i"}], "postprocess": function joiner(d) {return d.join('');}},
    {"name": "constant", "symbols": ["constant$string$1"], "postprocess":  (d) => ({
            type: 'constant',
            name: 'pi',
            value: Math.PI
        }) },
    {"name": "constant", "symbols": [{"literal":"e"}], "postprocess":  (d) => ({
            type: 'constant',
            name: 'e',
            value: Math.E
        }) },
    {"name": "variable$ebnf$1", "symbols": []},
    {"name": "variable$ebnf$1", "symbols": ["variable$ebnf$1", /[a-zA-Z0-9_]/], "postprocess": function arrpush(d) {return d[0].concat([d[1]]);}},
    {"name": "variable", "symbols": [/[a-zA-Z]/, "variable$ebnf$1"], "postprocess":  (d) => ({
            type: 'variable',
            name: d[0] + d[1].join('')
        }) },
    {"name": "function_call", "symbols": ["function_name", {"literal":"("}, "_", "argument_list", "_", {"literal":")"}], "postprocess":  (d) => ({
            type: 'function_call',
            name: d[0],
            arguments: d[3]
        }) },
    {"name": "function_call", "symbols": ["function_name", {"literal":"("}, "_", {"literal":")"}], "postprocess":  (d) => ({
            type: 'function_call',
            name: d[0],
            arguments: []
        }) },
    {"name": "function_name$string$1", "symbols": [{"literal":"s"}, {"literal":"i"}, {"literal":"n"}], "postprocess": function joiner(d) {return d.join('');}},
    {"name": "function_name", "symbols": ["function_name$string$1"], "postprocess": id},
    {"name": "function_name$string$2", "symbols": [{"literal":"c"}, {"literal":"o"}, {"literal":"s"}], "postprocess": function joiner(d) {return d.join('');}},
    {"name": "function_name", "symbols": ["function_name$string$2"], "postprocess": id},
    {"name": "function_name$string$3", "symbols": [{"literal":"t"}, {"literal":"a"}, {"literal":"n"}], "postprocess": function joiner(d) {return d.join('');}},
    {"name": "function_name", "symbols": ["function_name$string$3"], "postprocess": id},
    {"name": "function_name$string$4", "symbols": [{"literal":"l"}, {"literal":"o"}, {"literal":"g"}], "postprocess": function joiner(d) {return d.join('');}},
    {"name": "function_name", "symbols": ["function_name$string$4"], "postprocess": id},
    {"name": "function_name$string$5", "symbols": [{"literal":"l"}, {"literal":"n"}], "postprocess": function joiner(d) {return d.join('');}},
    {"name": "function_name", "symbols": ["function_name$string$5"], "postprocess": id},
    {"name": "function_name$string$6", "symbols": [{"literal":"s"}, {"literal":"q"}, {"literal":"r"}, {"literal":"t"}], "postprocess": function joiner(d) {return d.join('');}},
    {"name": "function_name", "symbols": ["function_name$string$6"], "postprocess": id},
    {"name": "function_name$string$7", "symbols": [{"literal":"a"}, {"literal":"b"}, {"literal":"s"}], "postprocess": function joiner(d) {return d.join('');}},
    {"name": "function_name", "symbols": ["function_name$string$7"], "postprocess": id},
    {"name": "function_name$string$8", "symbols": [{"literal":"f"}, {"literal":"l"}, {"literal":"o"}, {"literal":"o"}, {"literal":"r"}], "postprocess": function joiner(d) {return d.join('');}},
    {"name": "function_name", "symbols": ["function_name$string$8"], "postprocess": id},
    {"name": "function_name$string$9", "symbols": [{"literal":"c"}, {"literal":"e"}, {"literal":"i"}, {"literal":"l"}], "postprocess": function joiner(d) {return d.join('');}},
    {"name": "function_name", "symbols": ["function_name$string$9"], "postprocess": id},
    {"name": "function_name$string$10", "symbols": [{"literal":"r"}, {"literal":"o"}, {"literal":"u"}, {"literal":"n"}, {"literal":"d"}], "postprocess": function joiner(d) {return d.join('');}},
    {"name": "function_name", "symbols": ["function_name$string$10"], "postprocess": id},
    {"name": "function_name$string$11", "symbols": [{"literal":"m"}, {"literal":"a"}, {"literal":"x"}], "postprocess": function joiner(d) {return d.join('');}},
    {"name": "function_name", "symbols": ["function_name$string$11"], "postprocess": id},
    {"name": "function_name$string$12", "symbols": [{"literal":"m"}, {"literal":"i"}, {"literal":"n"}], "postprocess": function joiner(d) {return d.join('');}},
    {"name": "function_name", "symbols": ["function_name$string$12"], "postprocess": id},
    {"name": "function_name$string$13", "symbols": [{"literal":"p"}, {"literal":"o"}, {"literal":"w"}], "postprocess": function joiner(d) {return d.join('');}},
    {"name": "function_name", "symbols": ["function_name$string$13"], "postprocess": id},
    {"name": "argument_list", "symbols": ["expression", "_", {"literal":","}, "_", "argument_list"], "postprocess": (d) => [d[0], ...d[4]]},
    {"name": "argument_list", "symbols": ["expression"], "postprocess": (d) => [d[0]]},
    {"name": "number$ebnf$1", "symbols": [/[0-9]/]},
    {"name": "number$ebnf$1", "symbols": ["number$ebnf$1", /[0-9]/], "postprocess": function arrpush(d) {return d[0].concat([d[1]]);}},
    {"name": "number$ebnf$2", "symbols": [/[0-9]/]},
    {"name": "number$ebnf$2", "symbols": ["number$ebnf$2", /[0-9]/], "postprocess": function arrpush(d) {return d[0].concat([d[1]]);}},
    {"name": "number", "symbols": ["number$ebnf$1", {"literal":"."}, "number$ebnf$2"], "postprocess": (d) => d[0].join('') + d[1] + d[2].join('')},
    {"name": "number$ebnf$3", "symbols": [/[0-9]/]},
    {"name": "number$ebnf$3", "symbols": ["number$ebnf$3", /[0-9]/], "postprocess": function arrpush(d) {return d[0].concat([d[1]]);}},
    {"name": "number", "symbols": ["number$ebnf$3"], "postprocess": (d) => d[0].join('')},
    {"name": "_$ebnf$1", "symbols": []},
    {"name": "_$ebnf$1", "symbols": ["_$ebnf$1", /[ \t\n\r]/], "postprocess": function arrpush(d) {return d[0].concat([d[1]]);}},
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

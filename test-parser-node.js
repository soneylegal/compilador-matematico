const nearley = require('nearley');

const grammarRules = {
  Lexer: undefined,
  ParserRules: [
    {"name": "main", "symbols": ["_", "expression", "_"], "postprocess": (d) => d[1]},
    {"name": "expression", "symbols": ["factor"], "postprocess": (d) => d[0]},
    {"name": "factor", "symbols": [{"literal":"sqrt"}, "_", {"literal":"("}, "_", {"literal":"2"}, "_", {"literal":")"}], "postprocess": () => ({
        type: 'function_call',
        name: 'sqrt',
        arguments: [{ type: 'number', value: 2 }]
    })},
    {"name": "_$ebnf$1", "symbols": []},
    {"name": "_$ebnf$1", "symbols": ["_$ebnf$1", /[ \t\n\r]/], "postprocess": function arrpush(d) {return d[0].concat([d[1]]);}},
    {"name": "_", "symbols": ["_$ebnf$1"], "postprocess": () => null}
  ],
  ParserStart: "main"
};

const compiledGrammar = nearley.Grammar.fromCompiled(grammarRules);

const parseCode = (code) => {
  if (!code.trim()) return null;
  console.log('=== PARSER DEBUG ===');
  console.log('Input:', JSON.stringify(code));
  console.log('Esperando exatamente: "sqrt(2)"');
  
  const parser = new nearley.Parser(compiledGrammar);
  try {
    console.log('Iniciando parse...');
    parser.feed(code);
    
    console.log('Parse completo. Resultados:', parser.results.length);
    if (parser.results.length === 0) {
      console.log("❌ Nenhum resultado obtido");
      return null;
    }
    
    console.log('✅ Sucesso! Resultado:', JSON.stringify(parser.results[0], null, 2));
    return parser.results[0];
  } catch (e) {
    console.error('❌ Erro no parsing:');
    console.error('Mensagem:', e.message);
    console.error('Stack:', e.stack);
    if (e.token) {
      console.error('Token problemático:', e.token);
    }
    return null;
  }
};

console.log('=== TESTE DIRETO DO PARSER ===');
console.log('Testando "sqrt(2)"...');
parseCode('sqrt(2)');

console.log('\n=== TESTE OUTROS CASOS ===');
parseCode('sqrt(3)');
parseCode('sin(2)');
parseCode('sqrt( 2 )');

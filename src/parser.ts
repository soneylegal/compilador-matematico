import nearley from 'nearley';
// Executa o arquivo gerado (UMD) e popula globalThis.grammar
import './grammar/grammar.js';

// Recupera o objeto de gramática exposto globalmente pelo arquivo gerado
const compiledObj: any = (globalThis as any).grammar;
const compiledGrammar = nearley.Grammar.fromCompiled(compiledObj);

export const parseCode = (code: string) => {
  if (!code.trim()) return null;
  
  // A gramática agora usa um lexer, então não precisamos pré-processar a string.
  const parser = new nearley.Parser(compiledGrammar);
  
  try {
    parser.feed(code);
    
    if (parser.results.length === 0) {
      console.log("❌ Nenhum resultado obtido do parser.");
      return null;
    }
    
    if (parser.results.length > 1) {
      console.warn("⚠️ Gramática ambígua! Múltiplos resultados:", parser.results);
    }

    console.log('✅ Sucesso! Resultado:', JSON.stringify(parser.results[0], null, 2));
    return parser.results[0];
  } catch (e: any) {
    console.error('❌ Erro no parsing:', e.message);
    // Adiciona mais detalhes do erro se disponível
    if (e.token) {
      const token = e.token;
      const line = token.line;
      const col = token.col;
      console.error(`  Erro próximo à linha ${line}, coluna ${col}: "${token.value}" (tipo: ${token.type})`);
    }
    return null;
  }
};


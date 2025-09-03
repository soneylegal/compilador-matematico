// Script de teste para o parser
import { parseCode } from './src/parser.ts';

console.log('=== TESTE DIRETO DO PARSER ===');
console.log('Testando "sqrt(2)"...');

try {
  const result = parseCode('sqrt(2)');
  console.log('Resultado:', result);
} catch (e) {
  console.error('Erro:', e);
}

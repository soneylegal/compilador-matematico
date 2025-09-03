import { useState, useEffect } from 'react'
import './App.css'
import Editor from './components/Editor/Editor'
import Visualization from './components/Visualization/Visualization'
import Examples from './components/Examples/Examples'
import { parseCode } from "./parser";

export default function App() {
  const [code, setCode] = useState('sqrt(sin(30))')
  const [ast, setAst] = useState(null)
  const [logs, setLogs] = useState<string[]>([])

  const addLog = (message: string) => {
    console.log(message)
    setLogs(prev => [...prev, message])
  }

  // Parse código inicial
  useEffect(() => {
    console.log('=== USEEFFECT EXECUTADO ===');
    console.log('Código inicial:', JSON.stringify(code));
    
    addLog('=== PARSE INICIAL ===')
    addLog(`Parsing: "${code}"`)
    const parsedAST = parseCode(code)
    
    console.log('Resultado parseCode:', parsedAST);
    
    addLog(`Resultado: ${parsedAST ? 'SUCESSO' : 'FALHOU'}`)
    if (parsedAST) {
      addLog(JSON.stringify(parsedAST, null, 2))
    }
    setAst(parsedAST)
  }, [])

  const handleCodeChange = (newCode: string) => {
    setCode(newCode)
    addLog(`=== NOVA ENTRADA ===`)
    addLog(`Parsing: "${newCode}"`)
    const parsedAST = parseCode(newCode)
    addLog(`Resultado: ${parsedAST ? 'SUCESSO' : 'FALHOU'}`)
    if (parsedAST) {
      addLog(JSON.stringify(parsedAST, null, 2))
    }
    setAst(parsedAST)
  }

  const handleExampleSelect = (exampleCode: string) => {
    handleCodeChange(exampleCode)
  }

  const testParser = () => {
    addLog('=== TESTE ESPECÍFICO: sqrt(2) ===')
    const testInput = 'sqrt(2)'
    addLog(`Testando entrada exata: "${testInput}"`)
    
    try {
      const result = parseCode(testInput)
      if (result) {
        addLog('✅ SUCESSO!')
        addLog(JSON.stringify(result, null, 2))
      } else {
        addLog('❌ FALHOU: resultado nulo')
      }
    } catch (e: any) {
      addLog('💥 ERRO: ' + e.message)
    }
    
    addLog('=== TESTE VARIAÇÕES ===')
    const variations = ['sqrt( 2)', 'sqrt(2 )', ' sqrt(2) ', 'sqrt(3)']
    variations.forEach(test => {
      addLog(`Testando: "${test}"`)
      try {
        const result = parseCode(test)
        addLog(result ? '✅ Sucesso' : '❌ Falhou')
      } catch (e: any) {
        addLog('💥 Erro: ' + e.message)
      }
    })
  }

  return (
    <div className="App">
      <h1>🔧 Compilador Visível - Debug Mode</h1>
      <p>Digite uma fórmula matemática e veja sua árvore sintática:</p>
      
      <button onClick={testParser} style={{marginBottom: '10px', padding: '5px 10px'}}>
        🔍 Testar Parser (ver console)
      </button>
      
      <Examples onExampleSelect={handleExampleSelect} />
      <Editor code={code} setCode={handleCodeChange} />
      <Visualization ast={ast} />
      
      <div style={{marginTop: '20px', padding: '10px', background: '#f5f5f5', borderRadius: '5px'}}>
        <h3>Logs de Parsing</h3>
        <div style={{maxHeight: '300px', overflowY: 'auto', fontFamily: 'monospace', fontSize: '12px'}}>
          {logs.map((log, i) => (
            <div key={i} style={{margin: '2px 0', whiteSpace: 'pre-wrap'}}>{log}</div>
          ))}
        </div>
        <button onClick={() => setLogs([])} style={{marginTop: '5px', padding: '3px 8px'}}>
          🗑️ Limpar Logs
        </button>
      </div>
    </div>
  )
}


import React from 'react';
import './Examples.css';

interface ExamplesProps {
  onExampleSelect: (example: string) => void;
}

const Examples: React.FC<ExamplesProps> = ({ onExampleSelect }) => {
  const examples = [
    {
      category: 'Básico',
      items: [
        { name: 'Número simples', code: '42' },
        { name: 'Soma', code: '2 + 3' },
        { name: 'Subtração', code: '10 - 4' },
        { name: 'Multiplicação', code: '5 * 6' },
        { name: 'Divisão', code: '15 / 3' }
      ]
    },
    {
      category: 'Exponenciação',
      items: [
        { name: 'Potência simples', code: '2 ^ 3' },
        { name: 'Com parênteses', code: '2 ^ (1 + 2)' },
        { name: 'Associatividade', code: '2 ^ 3 ^ 2' }
      ]
    },
    {
      category: 'Com Parênteses',
      items: [
        { name: 'Expressão com parênteses', code: '5 * (2 + 3)' },
        { name: 'Precedência', code: '(10 - 4) / 2' },
        { name: 'Aninhados', code: '((2 + 3) * 4)' }
      ]
    },
    {
      category: 'Constantes',
      items: [
        { name: 'Pi', code: 'pi' },
        { name: 'Euler', code: 'e' },
        { name: 'Pi vezes 2', code: 'pi * 2' },
        { name: 'E elevado a 2', code: 'e ^ 2' }
      ]
    },
    {
      category: 'Variáveis',
      items: [
        { name: 'Variável x', code: 'x' },
        { name: 'Soma com variável', code: 'x + 5' },
        { name: 'Produto', code: '2 * x' },
        { name: 'Fórmula quadrática', code: 'x ^ 2 + 2 * x + 1' }
      ]
    },
    {
      category: 'Funções',
      items: [
        { name: 'Seno', code: 'sin(x)' },
        { name: 'Cosseno de pi', code: 'cos(pi)' },
        { name: 'Raiz quadrada', code: 'sqrt(16)' },
        { name: 'Logaritmo', code: 'log(100)' },
        { name: 'Valor absoluto', code: 'abs(-5)' }
      ]
    },
    {
      category: 'Funções com Múltiplos Argumentos',
      items: [
        { name: 'Máximo de 2', code: 'max(3, 5)' },
        { name: 'Mínimo de 3', code: 'min(1, 2, 3)' },
        { name: 'Max com expressões', code: 'max(2 + 3, 4 * 2)' }
      ]
    },
    {
      category: 'Negativos',
      items: [
        { name: 'Número negativo', code: '-5' },
        { name: 'Negativo em expressão', code: '10 + -3' },
        { name: 'Negativo com parênteses', code: '-(2 + 3)' }
      ]
    },
    {
      category: 'Decimais',
      items: [
        { name: 'Número decimal', code: '3.14' },
        { name: 'Soma decimal', code: '2.5 + 1.5' },
        { name: 'Divisão decimal', code: '7.5 / 2.5' }
      ]
    },
    {
      category: 'Complexas',
      items: [
        { name: 'Distância euclidiana', code: 'sqrt(x ^ 2 + y ^ 2)' },
        { name: 'Função trigonométrica', code: 'sin(pi / 2)' },
        { name: 'Expressão mista', code: '2 * sin(x) + cos(y)' }
      ]
    }
  ];

  return (
    <div className="examples-container">
      <h3>Exemplos</h3>
      <div className="examples-grid">
        {examples.map((category) => (
          <div key={category.category} className="examples-category">
            <h4>{category.category}</h4>
            <div className="examples-list">
              {category.items.map((example, index) => (
                <button
                  key={index}
                  className="example-button"
                  onClick={() => onExampleSelect(example.code)}
                  title={example.code}
                >
                  <span className="example-name">{example.name}</span>
                  <code className="example-code">{example.code}</code>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Examples;

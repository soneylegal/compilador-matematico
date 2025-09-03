import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import './Visualization.css';

interface ASTNode {
  type: string;
  operator?: string;
  value?: number;
  name?: string;
  operand?: ASTNode;
  left?: ASTNode;
  right?: ASTNode;
  arguments?: ASTNode[];
}

interface VisualizationProps {
  ast: ASTNode | null;
}

const Visualization: React.FC<VisualizationProps> = ({ ast }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  const convertASTToD3Tree = (node: ASTNode): any => {
    if (!node) return null;

    if (node.type === 'number') {
      return {
        name: node.value?.toString() || '?',
        type: 'number',
        children: []
      };
    }

    if (node.type === 'variable') {
      return {
        name: node.name || '?',
        type: 'variable',
        children: []
      };
    }

    if (node.type === 'constant') {
      return {
        name: node.name || '?',
        type: 'constant',
        children: []
      };
    }

    if (node.type === 'binary_op' || node.type === 'logical_op') {
      const children = [];
      if (node.left) children.push(convertASTToD3Tree(node.left));
      if (node.right) children.push(convertASTToD3Tree(node.right));

      return {
        name: node.operator || '?',
        type: 'operator',
        children
      };
    }

    if (node.type === 'unary_op') {
      const children: any[] = [];
      if (node.operand) children.push(convertASTToD3Tree(node.operand));

      return {
        name: node.operator || '?',
        type: 'unary_operator',
        children
      };
    }

    if (node.type === 'function_call') {
      const children: any[] = [];
      if (node.arguments) {
        node.arguments.forEach(arg => {
          if (arg) children.push(convertASTToD3Tree(arg));
        });
      }

      return {
        name: node.name || '?',
        type: 'function',
        children
      };
    }

    return {
      name: node.type,
      type: 'unknown',
      children: []
    };
  };

  useEffect(() => {
    if (!ast || !svgRef.current) {
      // Limpa o SVG se não há AST
      d3.select(svgRef.current).selectAll("*").remove();
      return;
    }

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove(); // Limpa o conteúdo anterior

    const width = 800;
    const height = 400;
    const margin = { top: 20, right: 120, bottom: 20, left: 120 };

    // Configuração do SVG
    svg
      .attr('width', width)
      .attr('height', height);

    const g = svg.append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Converte AST para formato D3
    const treeData = convertASTToD3Tree(ast);
    
    // Cria a hierarquia
    const root = d3.hierarchy(treeData);

    // Cria o layout da árvore
    const treeLayout = d3.tree<any>()
      .size([height - margin.top - margin.bottom, width - margin.left - margin.right]);

    treeLayout(root);

    // Links (linhas conectando os nós)
    g.selectAll('.link')
      .data(root.links())
      .enter()
      .append('path')
      .attr('class', 'link')
      .attr('d', (d: any) => {
        const source = [d.source.y, d.source.x];
        const target = [d.target.y, d.target.x];
        return `M ${source[0]} ${source[1]} L ${target[0]} ${target[1]}`;
      });

    // Nós
    const nodes = g.selectAll('.node')
      .data(root.descendants())
      .enter()
      .append('g')
      .attr('class', 'node')
      .attr('transform', (d: any) => `translate(${d.y},${d.x})`);

    // Círculos dos nós
    nodes.append('circle')
      .attr('r', 25)
      .attr('class', (d: any) => `node-${d.data.type}`);

    // Texto dos nós
    nodes.append('text')
      .attr('dy', '0.35em')
      .attr('text-anchor', 'middle')
      .text((d: any) => d.data.name)
      .style('font-family', 'monospace')
      .style('font-size', '14px')
      .style('fill', 'white');

  }, [ast]);

  return (
    <div className="visualization-container">
      <h3>Árvore Sintática Abstrata (AST)</h3>
      {!ast ? (
        <div className="no-ast-message">
          Digite uma expressão matemática para ver a árvore sintática
        </div>
      ) : (
        <svg ref={svgRef} className="ast-svg"></svg>
      )}
    </div>
  );
};

export default Visualization;

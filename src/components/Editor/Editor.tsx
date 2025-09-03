import React from 'react';
import './Editor.css';

interface EditorProps {
  code: string;
  setCode: (code: string) => void;
}

const Editor: React.FC<EditorProps> = ({ code, setCode }) => {
  return (
    <div className="editor-container">
      <textarea
        className="editor-textarea"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="Digite seu código aqui..."
      />
    </div>
  );
};

export default Editor;

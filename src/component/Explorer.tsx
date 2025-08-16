import React, { useState } from 'react';
import './Explorer.css';

const Explorer: React.FC = () => {
  const [color, setColor] = useState<string>('hotpink');

  return (
    <div className="explorer-container">
      <h1 className="explorer-title">Color Explorer</h1>

      <input
      
        type="text"
        value={color}
        onChange={(e) => setColor(e.target.value)}
        className="color-input"
        placeholder="Type a color (e.g. red, #00ff00, rgb(255,0,0))"
      />

      <div
        className="color-circle"
        style={{ backgroundColor: color }}
      />
    </div>
  );

};

export default Explorer;

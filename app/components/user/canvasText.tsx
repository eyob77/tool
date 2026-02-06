import React, { useState, useEffect } from 'react';
import { useNode } from "@craftjs/core";

type CanvasTextProps = {
  text: string;
  typography?: {
    fontSize?: number | string;
    textAlign?: string;
  };
  color?: string;
};

export const CanvasText = (({ text, typography = {}, color }) => {
  const { 
    connectors: { connect, drag }, 
    selected, 
    actions: { setProp } 
  } = useNode((state) => ({
    selected: state.events.selected,
  }));

  const [editable, setEditable] = useState(false);

  // If unselected, turn off editing mode
  useEffect(() => {
    if (!selected) setEditable(false);
  }, [selected]);

  return (
    <div 
      ref={(dom) => {
        if (dom) connect(drag(dom));
      }}
      onClick={() => selected && setEditable(true)}
      style={{
        fontSize: `${typography.fontSize || 16}px`,
        textAlign: (typography.textAlign as React.CSSProperties['textAlign']) || 'left',
        color: color || '#000000',
        outline: 'none',
      }}
    >
      {editable ? (
        <input
          className="bg-blue-50 border border-blue-300 outline-none w-full"
          value={text}
          autoFocus
          onChange={(e) => setProp((props: CanvasTextProps) => (props.text = e.target.value))}
          onBlur={() => setEditable(false)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') setEditable(false);
          }}
        />
      ) : (
        <h2 className="cursor-text">{text}</h2>
      )}
    </div>
  );
}) as React.FC<CanvasTextProps> & { craft?: any };

CanvasText.craft = {
  displayName: 'Text Block',
  props: {
    text: "Double click to edit",
    typography: { fontSize: '16', textAlign: 'left' },
  },
};
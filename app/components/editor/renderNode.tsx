import { useNode, useEditor } from '@craftjs/core';
import React from 'react';

export const RenderNode = ({ render }: { render: React.ReactElement }) => {
  const { id } = useNode();
  const { actions, isActive, isHovered, dom, name } = useNode((node) => ({
    isActive: node.events.selected,
    isHovered: node.events.hovered,
    dom: node.dom,
    name: node.data.custom.displayName || node.data.name,
  }));

  const getPos = () => {
    if (!dom) return { top: 0, left: 0, width: 0, height: 0 };
    const { top, left, width, height } = dom.getBoundingClientRect();
    return { top, left, width, height };
  };

  const pos = getPos();

  return (
    <>
      {/* Selection/Hover Overlay */}
      {(isActive || isHovered) && dom ? (
        <div
          className={`fixed z-50 pointer-events-none border ${
            isActive ? 'border-blue-500' : 'border-blue-400 opacity-60'
          }`}
          style={{
            left: `${pos.left}px`,
            top: `${pos.top}px`,
            width: `${pos.width}px`,
            height: `${pos.height}px`,
          }}
        >
          <div className={`absolute -top-5 -left-px px-1.5 py-0.5 text-[9px] text-white font-medium h-5 flex items-center ${isActive ? 'bg-blue-500' : 'bg-blue-400'}`}>
            {name}
          </div>
        </div>
      ) : null}
      {render}
    </>
  );
};
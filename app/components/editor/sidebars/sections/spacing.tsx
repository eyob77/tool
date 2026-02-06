import React from 'react';
import { useEditor } from '@craftjs/core';

export const Spacing = () => {
  const { selectedNodeId, actions, props } = useEditor((state) => {
    const [selectedId] = state.events.selected;
    return {
      selectedNodeId: selectedId,
      props: selectedId ? state.nodes[selectedId].data.props : {},
    };
  });

  if (!selectedNodeId) return null;

  const updateSpacing = (type: string, value: string) => {
    actions.setProp(selectedNodeId, (props) => {
      if (!props.spacing) props.spacing = {};
      props.spacing[type] = value;
    });
  };

  const InputField = ({ type, label }: { type: string, label: string }) => (
    <input
      className="w-8 bg-transparent text-[10px] text-center outline-none hover:bg-zinc-700 focus:text-blue-400 text-white"
      placeholder="0"
      value={props.spacing?.[type] || ''}
      onChange={(e) => updateSpacing(type, e.target.value)}
    />
  );

  return (
    <div className="p-3 border-b border-[#333]">
      <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-4">Spacing</div>
      
      {/* Visual Box Model */}
      <div className="relative w-full aspect-2/1 bg-[#2c2c2c] rounded border border-[#444] flex items-center justify-center">
        <span className="absolute top-1 left-2 text-[8px] text-zinc-600 font-bold uppercase">Margin</span>
        
        {/* Margin Inputs */}
        <div className="absolute top-1"><InputField type="marginTop" label="MT" /></div>
        <div className="absolute bottom-1"><InputField type="marginBottom" label="MB" /></div>
        <div className="absolute left-1"><InputField type="marginLeft" label="ML" /></div>
        <div className="absolute right-1"><InputField type="marginRight" label="MR" /></div>

        {/* Inner Padding Box */}
        <div className="w-[65%] h-[55%] bg-[#3d3d3d] rounded border border-[#555] flex items-center justify-center relative">
          <span className="absolute top-1 left-1.5 text-[8px] text-zinc-500 font-bold uppercase">Padding</span>
          
          <div className="absolute top-0.5"><InputField type="paddingTop" label="PT" /></div>
          <div className="absolute bottom-0.5"><InputField type="paddingBottom" label="PB" /></div>
          
          {/* Center visual icon */}
          <div className="w-8 h-3 bg-[#1e1e1e] rounded-sm opacity-50"></div>
        </div>
      </div>
    </div>
  );
};
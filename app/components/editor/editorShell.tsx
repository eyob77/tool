import React from 'react';
import { Editor } from '@craftjs/core';
import { LeftSidebar } from './sidebars/leftSidebar';
import { RightSidebar } from './sidebars/rightSidebar';
import { Viewport } from './viewport';

// We will import our User Components here later
import { CanvasContainer } from '../user/canvasConatiner'; 
import { CanvasText } from '../user/canvasText'; 
import { RenderNode } from './renderNode';

export const EditorShell = () => {
  return (
    <div className="h-screen w-full flex flex-col bg-[#1e1e1e] text-[#b3b3b3] select-none overflow-hidden">
      {/* Top Bar - 40px height */}
      <header className="h-10 border-b border-[#333] flex items-center justify-between px-4 bg-[#2c2c2c]">
        <div className="text-xs font-bold text-white">WEBFLOW CLONE</div>
        <div className="flex gap-4">
            <button className="text-[10px] bg-blue-600 px-3 py-1 rounded text-white hover:bg-blue-500">
                EXPORT CODE
            </button>
        </div>
      </header>

      <Editor
        resolver={{
          CanvasContainer,
          CanvasText,
        }}
        onRender={RenderNode}
      >
        <div className="flex flex-1 overflow-hidden">
          {/* Left Sidebar */}
          <LeftSidebar />

          {/* Center Canvas Area */}
          <Viewport>{null}</Viewport>

          {/* Right Sidebar */}
          <RightSidebar />
        </div>
      </Editor>
    </div>
  );
};
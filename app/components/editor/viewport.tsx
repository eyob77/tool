import { useEditor } from "@craftjs/core";

import { ReactNode } from "react";

export const Viewport = ({ children }: { children: ReactNode }) => {
  const { actions } = useEditor();

  return (
    <div 
      className="flex-1 bg-[#0a0a0a] p-10 overflow-y-auto"
      onClick={() => {
        // This is the key: clicking the gray background kills all selection/hover
        actions.selectNode(undefined);
      }}
    >
      <div 
        className="bg-white min-h-screen mx-auto max-w-300"
        onClick={(e) => e.stopPropagation()} // Prevents the background click from firing when clicking the page
      >
        {children}
      </div>
    </div>
  );
};
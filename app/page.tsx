'use client';

import { EditorShell } from "./components/editor/editorShell";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#1e1e1e]">
      {/* The EditorShell contains the Craft.js <Editor> provider, 
        which wraps our Left Sidebar, Canvas (Viewport), and Right Sidebar.
      */}
      <EditorShell />
    </main>
  );
}
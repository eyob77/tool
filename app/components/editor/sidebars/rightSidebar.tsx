import { Spacing } from "./sections/spacing";

export const RightSidebar = () => (
  <aside className="w-70 border-l border-[#333] bg-[#2c2c2c] flex flex-col">
    <div className="p-3 text-[10px] font-bold uppercase tracking-wider border-b border-[#333]">
      Style Inspector
    </div>
    {/* This is where Piece 1: Spacing will live */}
    <Spacing />

  </aside>
);
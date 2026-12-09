import React from "react";
import { ArchitectureNode } from "@/data/portfolio";

export function ArchitectureDiagram({
  nodes,
}: {
  nodes: ArchitectureNode[];
}) {
  return (
    <div className="my-5 overflow-x-auto">
      <div className="flex flex-col md:flex-row items-stretch justify-between gap-2">
        {nodes.map((node, i) => (
          <React.Fragment key={node.id}>
            <div className="flex-1 border border-stone-border border-t-2 border-t-plum bg-paper-subtle px-3.5 py-3">
              <div className="font-mono text-[10px] tracking-[0.12em] text-plum font-semibold">
                0{i + 1}
              </div>
              <div className="mt-1 font-serif text-[15px] font-semibold text-ink leading-snug">
                {node.title}
              </div>
              <div className="mt-1 font-mono text-[10.5px] text-ink-muted leading-snug">
                {node.subtitle}
              </div>
            </div>
            {i < nodes.length - 1 && (
              <div className="flex items-center justify-center text-plum shrink-0 py-0.5 md:py-0 font-mono text-xs">
                <span className="md:hidden">↓</span>
                <span className="hidden md:inline">→</span>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

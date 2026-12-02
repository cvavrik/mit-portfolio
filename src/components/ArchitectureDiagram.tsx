import React from "react";
import { ArchitectureNode } from "@/data/portfolio";

export function ArchitectureDiagram({
  nodes,
}: {
  nodes: ArchitectureNode[];
}) {
  return (
    <div className="my-6 overflow-x-auto rounded-lg border border-stone-border bg-paper p-5">
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {nodes.map((node, i) => (
          <React.Fragment key={node.id}>
            <div className="flex-1 rounded-md border border-stone-border bg-paper-elevated px-4 py-3">
              <div className="font-mono text-[10px] text-plum">
                0{i + 1}
              </div>
              <div className="mt-0.5 font-serif text-base font-medium text-ink leading-snug">
                {node.title}
              </div>
              <div className="mt-1 font-mono text-[11px] text-ink-muted leading-snug">
                {node.subtitle}
              </div>
            </div>
            {i < nodes.length - 1 && (
              <div className="flex items-center justify-center text-plum shrink-0 py-1 md:py-0">
                <svg
                  width="22"
                  height="14"
                  viewBox="0 0 22 14"
                  fill="none"
                  className="rotate-90 md:rotate-0"
                >
                  <path
                    d="M1 7H20M20 7L14.5 1.5M20 7L14.5 12.5"
                    stroke="#C88800"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

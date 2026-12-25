import React, { useState } from 'react';
import { Cpu } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { useOrbitStore } from '../stores/orbitStore';

interface EngineeringXRayProps {
  project: ProjectItem;
}

const LAYER_COLORS: Record<string, { border: string; badge: string }> = {
  client: { border: '#FFF0DC', badge: 'CLIENT' },
  api: { border: '#DFC182', badge: 'API' },
  auth: { border: '#C5A059', badge: 'AUTH' },
  service: { border: '#C5A059', badge: 'SERVICE' },
  data: { border: '#DFC182', badge: 'DATA' },
  cloud: { border: '#FFF0DC', badge: 'CLOUD' },
};

/**
 * Interactive SVG Architecture X-Ray diagram with animated data-flow signals.
 * Reflects actual verified project architecture; gracefully static under reduced motion.
 */
export const EngineeringXRay: React.FC<EngineeringXRayProps> = ({ project }) => {
  const reducedMotion = useOrbitStore((s) => s.reducedMotion);
  const motionPaused = useOrbitStore((s) => s.motionPaused);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const { nodes, edges, summary } = project.architecture;
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const selectedNode = selectedNodeId ? nodeMap.get(selectedNodeId) : null;

  return (
    <div className="yk-panel-gold p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-[#C5A059]" />
          <span className="font-orbit text-[11px] font-semibold tracking-[0.22em] text-[#DFC182] uppercase">
            Engineering X-Ray
          </span>
        </div>
        <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#FFF0DC]/55 uppercase">
          {reducedMotion || motionPaused ? 'STATIC SCHEMATIC' : 'LIVE FLOW'} · CLICK NODES
        </span>
      </div>

      <p className="text-xs sm:text-sm text-[#FFF0DC]/72 mb-4 leading-relaxed">{summary}</p>

      <div className="w-full overflow-x-auto yk-scroll border border-[#FFF0DC]/10 bg-[#340307]/60 p-2">
        <svg
          viewBox="0 0 680 250"
          className="w-full min-w-[540px] h-auto"
          role="img"
          aria-label={`Architecture diagram for ${project.name}`}
        >
          {/* Subtle Cartesian blueprint grid */}
          <defs>
            <pattern id={`grid-${project.slug}`} width="34" height="34" patternUnits="userSpaceOnUse">
              <path
                d="M 34 0 L 0 0 0 34"
                fill="none"
                stroke="rgba(255, 240, 220, 0.045)"
                strokeWidth="0.7"
              />
            </pattern>
          </defs>
          <rect width="680" height="250" fill={`url(#grid-${project.slug})`} />

          {/* Edges */}
          {edges.map((edge, idx) => {
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;
            const mx = (from.x + to.x) / 2;
            const my = (from.y + to.y) / 2;
            const highlighted =
              selectedNodeId && (edge.from === selectedNodeId || edge.to === selectedNodeId);
            return (
              <g key={`${edge.from}-${edge.to}-${idx}`}>
                <line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={highlighted ? '#DFC182' : 'rgba(197, 160, 89, 0.4)'}
                  strokeWidth={highlighted ? 2.2 : 1.4}
                />
                {!reducedMotion && !motionPaused && (
                  <line
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke="#FFF0DC"
                    strokeOpacity={highlighted ? 0.95 : 0.55}
                    strokeWidth="1.5"
                    className="yk-flow-line"
                  />
                )}
                {edge.label && (
                  <g>
                    <rect
                      x={mx - 24}
                      y={my - 9}
                      width="48"
                      height="16"
                      fill="#43050A"
                      stroke="rgba(197, 160, 89, 0.35)"
                      strokeWidth="0.75"
                    />
                    <text
                      x={mx}
                      y={my + 2.5}
                      textAnchor="middle"
                      fill="#DFC182"
                      fontFamily="var(--font-mono)"
                      fontSize="8.5"
                      letterSpacing="0.1em"
                    >
                      {edge.label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {nodes.map((node) => {
            const style = LAYER_COLORS[node.layer] ?? LAYER_COLORS.service;
            const isSelected = selectedNodeId === node.id;
            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                onClick={() => setSelectedNodeId(isSelected ? null : node.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`${node.label}: ${node.sub}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedNodeId(isSelected ? null : node.id);
                  }
                }}
              >
                <rect
                  x="-62"
                  y="-28"
                  width="124"
                  height="56"
                  fill={isSelected ? '#790B13' : '#43050A'}
                  stroke={isSelected ? '#DFC182' : style.border}
                  strokeOpacity={isSelected ? 1 : 0.58}
                  strokeWidth={isSelected ? 2 : 1.1}
                />
                <text
                  x="0"
                  y="-12"
                  textAnchor="middle"
                  fill="#C5A059"
                  fontFamily="var(--font-mono)"
                  fontSize="8"
                  letterSpacing="0.16em"
                >
                  {style.badge}
                </text>
                <text
                  x="0"
                  y="4"
                  textAnchor="middle"
                  fill="#FFF0DC"
                  fontFamily="var(--font-orbit)"
                  fontSize="10"
                  fontWeight="600"
                >
                  {node.label}
                </text>
                <text
                  x="0"
                  y="19"
                  textAnchor="middle"
                  fill="rgba(255, 240, 220, 0.64)"
                  fontFamily="var(--font-sans)"
                  fontSize="8.5"
                >
                  {node.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {selectedNode && (
        <div className="mt-3 px-3 py-2 border-l-2 border-[#C5A059] bg-[#340307]/55 text-xs text-[#FFF0DC]/85">
          <span className="font-orbit text-[#DFC182] tracking-[0.14em] mr-2 uppercase">
            {selectedNode.label}
          </span>
          {selectedNode.sub} — Layer: <span className="font-mono-tech uppercase">{selectedNode.layer}</span>
        </div>
      )}
    </div>
  );
};

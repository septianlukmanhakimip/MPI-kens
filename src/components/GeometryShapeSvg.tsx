import React from 'react';
import type { Point2D, ShapeDefinition } from '../types/mpi';

interface GeometryShapeSvgProps {
  shape: ShapeDefinition;
  rotation?: number;
  showTicks?: boolean;
  showAngles?: boolean;
  showParallel?: boolean;
  showVertexLabels?: boolean;
  showGrid?: boolean;
  highlightFeature?: 'all' | 'sides' | 'angles' | 'parallel';
  size?: number;
  className?: string;
  strokeColor?: string;
  fillColor?: string;
}

function rotatePoint(p: Point2D, angleDeg: number, cx = 120, cy = 120): Point2D {
  const rad = (angleDeg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const dx = p.x - cx;
  const dy = p.y - cy;
  return {
    x: cx + dx * cos - dy * sin,
    y: cy + dx * sin + dy * cos,
    label: p.label,
  };
}

function getCentroid(pts: Point2D[]): Point2D {
  const sum = pts.reduce(
    (acc, p) => ({ x: acc.x + p.x, y: acc.y + p.y }),
    { x: 0, y: 0 }
  );
  return { x: sum.x / pts.length, y: sum.y / pts.length };
}

export const GeometryShapeSvg: React.FC<GeometryShapeSvgProps> = ({
  shape,
  rotation = 0,
  showTicks = true,
  showAngles = true,
  showParallel = true,
  showVertexLabels = true,
  showGrid = false,
  highlightFeature = 'all',
  size = 260,
  className = '',
  strokeColor = '#0F172A',
  fillColor = '#EFF6FF',
}) => {
  const rotatedVertices = shape.vertices.map((v) => rotatePoint(v, rotation));
  const centroid = getCentroid(rotatedVertices);
  const polygonPoints = rotatedVertices.map((v) => `${v.x.toFixed(1)},${v.y.toFixed(1)}`).join(' ');

  const sidesActive = showTicks && (highlightFeature === 'all' || highlightFeature === 'sides');
  const anglesActive = showAngles && (highlightFeature === 'all' || highlightFeature === 'angles');
  const parallelActive = showParallel && (highlightFeature === 'all' || highlightFeature === 'parallel');

  return (
    <svg
      viewBox="0 0 240 240"
      width={size}
      height={size}
      className={`select-none overflow-visible ${className}`}
      role="img"
      aria-label={`Gambar ${shape.name} dengan orientasi ${rotation} derajat`}
    >
      {showGrid && (
        <g stroke="#E2E8F0" strokeWidth="1" opacity="0.75">
          {[40, 80, 120, 160, 200].map((pos) => (
            <React.Fragment key={pos}>
              <line x1={pos} y1={16} x2={pos} y2={224} />
              <line x1={16} y1={pos} x2={224} y2={pos} />
            </React.Fragment>
          ))}
        </g>
      )}

      {/* Polygon body */}
      <polygon
        points={polygonPoints}
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth="3.2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* Angle markers */}
      {anglesActive &&
        shape.angles.map((angleSpec) => {
          const idx = angleSpec.vertexIndex;
          const n = rotatedVertices.length;
          const curr = rotatedVertices[idx];
          const prev = rotatedVertices[(idx - 1 + n) % n];
          const next = rotatedVertices[(idx + 1) % n];

          const v1x = prev.x - curr.x;
          const v1y = prev.y - curr.y;
          const len1 = Math.hypot(v1x, v1y) || 1;
          const u1x = v1x / len1;
          const u1y = v1y / len1;

          const v2x = next.x - curr.x;
          const v2y = next.y - curr.y;
          const len2 = Math.hypot(v2x, v2y) || 1;
          const u2x = v2x / len2;
          const u2y = v2y / len2;

          if (angleSpec.isRightAngle) {
            const boxSize = 14;
            const p1x = curr.x + u1x * boxSize;
            const p1y = curr.y + u1y * boxSize;
            const p2x = curr.x + u2x * boxSize;
            const p2y = curr.y + u2y * boxSize;
            const cornerX = curr.x + (u1x + u2x) * boxSize;
            const cornerY = curr.y + (u1y + u2y) * boxSize;

            return (
              <g key={`ang-${idx}`}>
                <polygon
                  points={`${curr.x},${curr.y} ${p1x},${p1y} ${cornerX},${cornerY} ${p2x},${p2y}`}
                  fill="#DBEAFE"
                  fillOpacity="0.8"
                  stroke="#1D4ED8"
                  strokeWidth="2"
                />
              </g>
            );
          }

          if (angleSpec.arcCount && angleSpec.arcCount > 0) {
            const arcs = Array.from({ length: angleSpec.arcCount });
            const cross = u1x * u2y - u1y * u2x;
            const sweepFlag = cross >= 0 ? 1 : 0;

            return (
              <g key={`ang-${idx}`}>
                {arcs.map((_, arcIdx) => {
                  const r = 16 + arcIdx * 5;
                  const sx = curr.x + u1x * r;
                  const sy = curr.y + u1y * r;
                  const ex = curr.x + u2x * r;
                  const ey = curr.y + u2y * r;
                  return (
                    <path
                      key={arcIdx}
                      d={`M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${r} ${r} 0 0 ${sweepFlag} ${ex.toFixed(1)} ${ey.toFixed(1)}`}
                      fill="none"
                      stroke="#D97706"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  );
                })}
                {angleSpec.degreeLabel && (
                  <text
                    x={curr.x + ((u1x + u2x) / (Math.hypot(u1x + u2x, u1y + u2y) || 1)) * 30}
                    y={curr.y + ((u1y + u2y) / (Math.hypot(u1x + u2x, u1y + u2y) || 1)) * 30 + 3}
                    textAnchor="middle"
                    className="fill-amber-800 text-[10px] font-semibold"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {angleSpec.degreeLabel}
                  </text>
                )}
              </g>
            );
          }

          return null;
        })}

      {/* Edge markers: tick marks & parallel chevron arrows */}
      {shape.edges.map((edge, idx) => {
        const p1 = rotatedVertices[edge.from];
        const p2 = rotatedVertices[edge.to];
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const len = Math.hypot(dx, dy) || 1;
        const ux = dx / len;
        const uy = dy / len;
        // Normal vector
        const nx = -uy;
        const ny = ux;

        // Midpoint along edge
        const mx = (p1.x + p2.x) / 2;
        const my = (p1.y + p2.y) / 2;

        // Place tick marks slightly before midpoint if parallel arrows are also shown
        const hasTicks = sidesActive && (edge.tickCount ?? 0) > 0;
        const hasParallel = parallelActive && (edge.parallelCount ?? 0) > 0;

        const tickCenterOffset = hasParallel ? -11 : 0;
        const parallelCenterOffset = hasTicks ? 12 : 0;

        return (
          <g key={`edge-${idx}`}>
            {hasTicks &&
              Array.from({ length: edge.tickCount || 0 }).map((_, tIdx) => {
                const spacing = 5;
                const totalOffset = (tIdx - ((edge.tickCount || 1) - 1) / 2) * spacing + tickCenterOffset;
                const cx = mx + ux * totalOffset;
                const cy = my + uy * totalOffset;
                return (
                  <line
                    key={`tick-${tIdx}`}
                    x1={cx - nx * 7}
                    y1={cy - ny * 7}
                    x2={cx + nx * 7}
                    y2={cy + ny * 7}
                    stroke="#059669"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                );
              })}

            {hasParallel &&
              Array.from({ length: edge.parallelCount || 0 }).map((_, pIdx) => {
                // Ensure parallel arrows on opposite edges point in consistent direction
                // by aligning unit vector with positive x (or positive y if vertical)
                const dirSign = ux > 0.01 || (Math.abs(ux) <= 0.01 && uy >= 0) ? 1 : -1;
                const ax = ux * dirSign;
                const ay = uy * dirSign;
                const spacing = 7;
                const offset = (pIdx - ((edge.parallelCount || 1) - 1) / 2) * spacing + parallelCenterOffset;
                const cx = mx + ux * offset;
                const cy = my + uy * offset;

                const tipX = cx + ax * 4;
                const tipY = cy + ay * 4;
                const backX = cx - ax * 4;
                const backY = cy - ay * 4;

                return (
                  <polyline
                    key={`par-${pIdx}`}
                    points={`${backX - nx * 5},${backY - ny * 5} ${tipX},${tipY} ${backX + nx * 5},${backY + ny * 5}`}
                    fill="none"
                    stroke="#2563EB"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                );
              })}
          </g>
        );
      })}

      {/* Vertices and labels */}
      {rotatedVertices.map((v, idx) => {
        const vx = v.x - centroid.x;
        const vy = v.y - centroid.y;
        const vLen = Math.hypot(vx, vy) || 1;
        const labelX = v.x + (vx / vLen) * 16;
        const labelY = v.y + (vy / vLen) * 16 + 4;

        return (
          <g key={`v-${idx}`}>
            <circle cx={v.x} cy={v.y} r="4.2" fill="#0F172A" stroke="#FFFFFF" strokeWidth="1.5" />
            {showVertexLabels && v.label && (
              <text
                x={labelX}
                y={labelY}
                textAnchor="middle"
                className="fill-slate-700 text-xs font-bold"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {v.label}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
};

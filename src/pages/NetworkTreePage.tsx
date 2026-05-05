import React, { useState, useMemo } from 'react';
import { colors } from '@/config/colors';
import { StarField } from '@/components/ui/StarField';
import { GlassCard } from '@/components/ui/GlassCard';
import { useAuthStore } from '@/store/authStore';
import { memberSubtree } from '@/data/mockTree';
import { getMemberById } from '@/data/mockMembers';
import type { BinaryTreeNode, Member } from '@/types';
import { ZoomIn, ZoomOut, Maximize, ChevronLeft } from 'lucide-react';

interface NetworkTreePageProps {
  onBack?: () => void;
}

export const NetworkTreePage = ({ onBack }: NetworkTreePageProps) => {
  const { user } = useAuthStore();
  const [zoom, setZoom] = useState(1);
  const [selectedNode, setSelectedNode] = useState<Member | null>(null);

  if (!user) return null;

  const tree = useMemo(() => memberSubtree(user.id), [user.id]);

  const renderNode = (node: BinaryTreeNode, x: number, y: number, level: number): React.ReactNode => {
    const nodeSize = 48;
    const horizontalGap = 280 / Math.pow(2, level);
    
    return (
      <g key={`${node.position}-${level}`}>
        {node.member && (
          <g
            transform={`translate(${x}, ${y})`}
            onClick={() => setSelectedNode(node.member)}
            style={{ cursor: 'pointer' }}
          >
            <circle
              r={nodeSize / 2}
              fill={node.member.status === 'active' ? colors.surface : colors.surfaceHover}
              stroke={node.member.status === 'active' ? colors.success : colors.warning}
              strokeWidth={2}
              strokeDasharray={node.member.status === 'pending' ? '4 2' : undefined}
              opacity={node.member.status === 'frozen' ? 0.5 : 1}
            />
            <text
              textAnchor="middle"
              y={nodeSize / 2 + 4}
              fill={colors.textPrimary}
              fontSize="10"
              fontFamily="monospace"
            >
              {node.member.id.slice(-4)}
            </text>
            <text
              textAnchor="middle"
              y={-nodeSize / 2 - 8}
              fill={colors.textMuted}
              fontSize="9"
            >
              {node.member.name.split(' ')[0]}
            </text>
          </g>
        )}
        
        {!node.member && level > 0 && (
          <g transform={`translate(${x}, ${y})`}>
            <circle
              r={nodeSize / 2}
              fill="transparent"
              stroke={colors.accent}
              strokeWidth={1.5}
              strokeDasharray="4 2"
            />
            <text
              textAnchor="middle"
              y={4}
              fill={colors.accent}
              fontSize="16"
            >
              +
            </text>
          </g>
        )}

        {node.left && (
          <>
            <line
              x1={x}
              y1={y + nodeSize / 2}
              x2={x - horizontalGap}
              y2={y + 80}
              stroke="rgba(8, 201, 239, 0.3)"
              strokeWidth={1.5}
            />
            {renderNode(node.left, x - horizontalGap, y + 80, level + 1)}
          </>
        )}
        
        {node.right && (
          <>
            <line
              x1={x}
              y1={y + nodeSize / 2}
              x2={x + horizontalGap}
              y2={y + 80}
              stroke="rgba(168, 85, 247, 0.3)"
              strokeWidth={1.5}
            />
            {renderNode(node.right, x + horizontalGap, y + 80, level + 1)}
          </>
        )}
      </g>
    );
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <StarField starCount={10} className="pointer-events-none" />
      
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm"
            style={{ color: colors.textMuted }}
          >
            <ChevronLeft size={18} />
            Back
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setZoom(Math.max(0.5, zoom - 0.1))}
              className="p-2 rounded-lg"
              style={{ background: colors.surface, border: `1px solid ${colors.border}` }}
            >
              <ZoomOut size={18} color={colors.textMuted} />
            </button>
            <span className="text-sm px-2" style={{ color: colors.textMuted }}>
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={() => setZoom(Math.min(1.5, zoom + 0.1))}
              className="p-2 rounded-lg"
              style={{ background: colors.surface, border: `1px solid ${colors.border}` }}
            >
              <ZoomIn size={18} color={colors.textMuted} />
            </button>
            <button
              onClick={() => setZoom(1)}
              className="p-2 rounded-lg"
              style={{ background: colors.surface, border: `1px solid ${colors.border}` }}
            >
              <Maximize size={18} color={colors.textMuted} />
            </button>
          </div>
        </div>

        <div className="mb-4">
          <h1 className="text-xl font-bold" style={{ color: colors.textPrimary }}>
            Network Tree — {user.id}
          </h1>
          <p className="text-sm" style={{ color: colors.textMuted }}>
            {user.name}
          </p>
        </div>

        <div
          className="overflow-auto rounded-xl"
          style={{
            background: colors.surface,
            border: `1px solid ${colors.border}`,
            height: 'calc(100vh - 250px)',
          }}
        >
          <svg
            width={800 * zoom}
            height={600 * zoom}
            viewBox="0 0 800 600"
            className="mx-auto"
          >
            {tree && renderNode(tree, 400, 40, 0)}
          </svg>
        </div>

        <div className="flex gap-4 mt-4 text-xs" style={{ color: colors.textMuted }}>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full" style={{ background: colors.success }} />
            Active
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full border" style={{ borderColor: colors.warning, borderStyle: 'dashed' }} />
            Pending
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full border" style={{ borderColor: colors.accent, borderStyle: 'dashed' }} />
            Empty
          </div>
        </div>
      </div>

      {selectedNode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-end"
          style={{ backgroundColor: 'rgba(8, 14, 42, 0.8)' }}
          onClick={() => setSelectedNode(null)}
        >
          <div
            className="w-full max-w-sm h-full p-6 overflow-auto"
            style={{
              background: `linear-gradient(180deg, ${colors.surface} 0%, ${colors.background} 100%)`,
              borderLeft: `1px solid ${colors.border}`,
              animation: 'slideInRight 0.3s ease-out',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold" style={{ color: colors.textPrimary }}>
                Member Details
              </h2>
              <button
                onClick={() => setSelectedNode(null)}
                className="text-sm"
                style={{ color: colors.textMuted }}
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <p className="text-xs uppercase tracking-wider mb-1" style={{ color: colors.textMuted }}>
                  Name
                </p>
                <p className="font-medium" style={{ color: colors.textPrimary }}>
                  {selectedNode.name}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider mb-1" style={{ color: colors.textMuted }}>
                  ID
                </p>
                <p className="font-mono" style={{ color: colors.textPrimary }}>
                  {selectedNode.id}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider mb-1" style={{ color: colors.textMuted }}>
                  Rank
                </p>
                <p style={{ color: colors.accent }}>
                  {selectedNode.rank.replace('_', ' ').replace(/\b\w/g, (l) => l.toUpperCase())}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider mb-1" style={{ color: colors.textMuted }}>
                  SP Points
                </p>
                <p style={{ color: colors.textPrimary }}>
                  L: {selectedNode.leftSP} · R: {selectedNode.rightSP}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider mb-1" style={{ color: colors.textMuted }}>
                  Status
                </p>
                <span
                  className="px-2 py-1 rounded-full text-xs"
                  style={{
                    background: selectedNode.status === 'active' ? 'rgba(34, 214, 123, 0.15)' : 'rgba(245, 166, 35, 0.15)',
                    color: selectedNode.status === 'active' ? colors.success : colors.warning,
                  }}
                >
                  {selectedNode.status}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
};
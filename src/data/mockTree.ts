import type { BinaryTreeNode } from '@/types';
import { getMemberById } from './mockMembers';

export const buildTreeFromRoot = (rootId: string): BinaryTreeNode | null => {
  const member = getMemberById(rootId);
  if (!member) return null;

  const buildNode = (memberId: string | null, depth: number, position: 'left' | 'right' | 'root'): BinaryTreeNode | null => {
    if (!memberId) {
      return {
        member: null,
        left: null,
        right: null,
        depth,
        position,
      };
    }

    const m = getMemberById(memberId);
    if (!m) {
      return {
        member: null,
        left: null,
        right: null,
        depth,
        position,
      };
    }

    return {
      member: m,
      left: buildNode(m.leftChildId, depth + 1, 'left'),
      right: buildNode(m.rightChildId, depth + 1, 'right'),
      depth,
      position,
    };
  };

  return buildNode(rootId, 0, 'root');
};

export const fullNetworkTree = buildTreeFromRoot('OM0000001');

export const memberSubtree = (memberId: string): BinaryTreeNode | null => {
  return buildTreeFromRoot(memberId);
};

export const getTreeStats = (rootId: string): { totalNodes: number; activeNodes: number; pendingNodes: number; maxDepth: number } => {
  const tree = buildTreeFromRoot(rootId);
  if (!tree) return { totalNodes: 0, activeNodes: 0, pendingNodes: 0, maxDepth: 0 };

  let totalNodes = 0;
  let activeNodes = 0;
  let pendingNodes = 0;
  let maxDepth = 0;

  const traverse = (node: BinaryTreeNode | null) => {
    if (!node) return;

    maxDepth = Math.max(maxDepth, node.depth);

    if (node.member) {
      totalNodes++;
      if (node.member.status === 'active') activeNodes++;
      if (node.member.status === 'pending') pendingNodes++;
    } else if (node.depth > 0) {
      totalNodes++;
    }

    traverse(node.left);
    traverse(node.right);
  };

  traverse(tree);
  return { totalNodes, activeNodes, pendingNodes, maxDepth };
};
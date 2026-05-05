import type { Member } from './Member';

export interface BinaryTreeNode {
  member: Member | null;
  left: BinaryTreeNode | null;
  right: BinaryTreeNode | null;
  depth: number;
  position: 'left' | 'right' | 'root';
}
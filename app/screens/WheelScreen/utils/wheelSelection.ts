/** Pure selection blocked rule — dragging or live ≠ committed. */
export function isSelectionBlocked(
  isDragging: boolean,
  liveIndex: number,
  committedIndex: number,
): boolean {
  "worklet"
  return isDragging || liveIndex !== committedIndex
}

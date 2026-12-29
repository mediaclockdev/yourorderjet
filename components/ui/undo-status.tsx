/** Says what just happened and offers to reverse it. Keep it rendered while empty, so it is announced. */
export function UndoStatus({ message, onUndo }: { message?: string; onUndo?: () => void }) {
  return (
    <p role="status" className="flex items-center gap-2 text-sm/[22px] font-medium text-muted not-empty:mt-4">
      {message}
      {message && onUndo && (
        <button type="button" onClick={onUndo} className="text-brand underline underline-offset-2">
          Undo
        </button>
      )}
    </p>
  );
}

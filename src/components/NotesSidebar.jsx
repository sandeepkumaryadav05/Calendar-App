export default function NotesSidebar({ notes, handleNotesChange }) {
  return (
    <div className="notes-section">
      <div className="notes-title">Notes</div>
      <textarea 
        className="notes-textarea" 
        value={notes}
        onChange={handleNotesChange}
        placeholder="Jot down general memos for the month..."
      />
    </div>
  );
}

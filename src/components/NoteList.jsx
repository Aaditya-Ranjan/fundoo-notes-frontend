import NoteCard from './NoteCard';

function NoteList({ notes, loading, error, emptyMessage, onEdit, onDelete, renderActions }) {
  if (loading) {
    return <p className="fn-empty">Loading notes...</p>;
  }
  if (error) {
    return <p className="fn-empty fn-empty--error">{error}</p>;
  }
  if (!notes || notes.length === 0) {
    return <p className="fn-empty">{emptyMessage || 'No notes yet. Start by writing one above.'}</p>;
  }

  return (
    <div className="fn-grid">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          onEdit={onEdit}
          onDelete={onDelete}
          renderActions={renderActions}
        />
      ))}
    </div>
  );
}

export default NoteList;

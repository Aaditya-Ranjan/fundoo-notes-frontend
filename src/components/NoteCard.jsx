import { useState } from 'react';

// Pure presentational card. Action buttons (pin/archive/trash) arrive in
// the feature/note-actions branch. For now the card supports inline edit
// and delete.
function NoteCard({ note, onEdit, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(note.title || '');
  const [description, setDescription] = useState(note.description || '');

  const handleSave = async () => {
    await onEdit(note.id, { title: title.trim(), description: description.trim() });
    setEditing(false);
  };

  const handleCancel = () => {
    setTitle(note.title || '');
    setDescription(note.description || '');
    setEditing(false);
  };

  return (
    <article className="fn-card">
      {editing ? (
        <>
          <input
            className="fn-card__title-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
          />
          <textarea
            className="fn-card__body-input"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Take a note..."
            rows={4}
          />
          <div className="fn-card__row">
            <button className="fn-card__btn" onClick={handleSave}>Save</button>
            <button className="fn-card__btn fn-card__btn--ghost" onClick={handleCancel}>Cancel</button>
          </div>
        </>
      ) : (
        <>
          {note.title && <h3 className="fn-card__title">{note.title}</h3>}
          {note.description && <p className="fn-card__body">{note.description}</p>}
          <div className="fn-card__row">
            <button className="fn-card__btn fn-card__btn--ghost" onClick={() => setEditing(true)}>Edit</button>
            <button className="fn-card__btn fn-card__btn--danger" onClick={() => onDelete(note.id)}>Delete</button>
          </div>
        </>
      )}
    </article>
  );
}

export default NoteCard;

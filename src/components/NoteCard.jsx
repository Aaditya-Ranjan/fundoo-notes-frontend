import { useState } from 'react';

// Reusable note card. The parent controls what each button actually
// does by passing handlers via `renderActions`. If `renderActions` is
// not supplied, the default action set is shown (pin / archive / trash
// / edit / delete).
function NoteCard({
  note,
  onEdit,
  onDelete,
  onPin,
  onArchive,
  onTrash,
  onRestore,
  onDeleteForever,
  renderActions
}) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(note.title || '');
  const [description, setDescription] = useState(note.description || '');

  const handleSave = async () => {
    if (onEdit) {
      await onEdit(note.id, { title: title.trim(), description: description.trim() });
    }
    setEditing(false);
  };

  const handleCancel = () => {
    setTitle(note.title || '');
    setDescription(note.description || '');
    setEditing(false);
  };

  const defaultActions = (
    <>
      {onPin && (
        <button
          className="fn-card__icon"
          title={note.pinned ? 'Unpin' : 'Pin'}
          onClick={() => onPin(note)}
        >
          {note.pinned ? 'Unpin' : 'Pin'}
        </button>
      )}
      {onArchive && (
        <button
          className="fn-card__icon"
          title={note.archived ? 'Unarchive' : 'Archive'}
          onClick={() => onArchive(note)}
        >
          {note.archived ? 'Unarchive' : 'Archive'}
        </button>
      )}
      {onTrash && (
        <button
          className="fn-card__icon"
          title="Move to trash"
          onClick={() => onTrash(note)}
        >
          Trash
        </button>
      )}
      {onEdit && (
        <button className="fn-card__icon" onClick={() => setEditing(true)}>Edit</button>
      )}
      {onDelete && (
        <button
          className="fn-card__icon fn-card__icon--danger"
          onClick={() => onDelete(note.id)}
        >
          Delete
        </button>
      )}
    </>
  );

  const restoreActions = (
    <>
      {onRestore && (
        <button className="fn-card__icon" onClick={() => onRestore(note)}>Restore</button>
      )}
      {onDeleteForever && (
        <button
          className="fn-card__icon fn-card__icon--danger"
          onClick={() => onDeleteForever(note.id)}
        >
          Delete forever
        </button>
      )}
    </>
  );

  const cardClass = 'fn-card' + (note.pinned ? ' fn-card--pinned' : '');

  return (
    <article className={cardClass}>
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
          {note.reminderAt && (
            <span className="fn-card__chip" title="Reminder">
              Reminder: {new Date(note.reminderAt).toLocaleString()}
            </span>
          )}
          {Array.isArray(note.labels) && note.labels.length > 0 && (
            <div className="fn-card__chips">
              {note.labels.map((l) => (
                <span key={l.id || l} className="fn-card__chip">{l.name || l}</span>
              ))}
            </div>
          )}
          <div className="fn-card__row">
            {renderActions
              ? renderActions(note)
              : (note.trashed ? restoreActions : defaultActions)}
          </div>
        </>
      )}
    </article>
  );
}

export default NoteCard;

import { useEffect, useState } from 'react';
import {
  getLabels,
  createLabel,
  deleteLabel,
  addLabelToNote,
  removeLabelFromNote
} from '../services/labelService';
import { extractServerMessage } from '../utils/validators';

// Modal that lets the user attach existing labels to a note, create new
// labels on the fly, and remove labels from notes or the label list
// entirely. Opens when the parent sets `open` to true.
function LabelModal({ open, note, onClose, onChanged }) {
  const [labels, setLabels] = useState([]);
  const [newName, setNewName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;
    let mounted = true;
    setLoading(true);
    getLabels()
      .then(({ data }) => {
        if (!mounted) return;
        const list = Array.isArray(data) ? data : data?.labels || [];
        setLabels(list);
      })
      .catch((err) => mounted && setError(extractServerMessage(err, 'Failed to load labels.')))
      .finally(() => mounted && setLoading(false));
    return () => { mounted = false; };
  }, [open]);

  if (!open) return null;

  const isAttached = (labelId) =>
    Array.isArray(note?.labels) &&
    note.labels.some((l) => (l.id || l) === labelId);

  const handleToggleAttach = async (label) => {
    if (!note) return;
    try {
      if (isAttached(label.id)) {
        await removeLabelFromNote(note.id, label.id);
      } else {
        await addLabelToNote(note.id, label.id);
      }
      onChanged && onChanged();
    } catch (err) {
      setError(extractServerMessage(err, 'Could not update label.'));
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    const name = newName.trim();
    if (!name) return;
    try {
      const { data } = await createLabel(name);
      const created = data?.id ? data : { id: data, name };
      setLabels((prev) => [...prev, created]);
      setNewName('');
    } catch (err) {
      setError(extractServerMessage(err, 'Could not create label.'));
    }
  };

  const handleDeleteLabel = async (id) => {
    try {
      await deleteLabel(id);
      setLabels((prev) => prev.filter((l) => l.id !== id));
      onChanged && onChanged();
    } catch (err) {
      setError(extractServerMessage(err, 'Could not delete label.'));
    }
  };

  return (
    <div className="fn-modal" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="fn-modal__panel" onClick={(e) => e.stopPropagation()}>
        <div className="fn-modal__header">
          <h3>{note ? 'Labels for note' : 'Manage labels'}</h3>
          <button className="fn-card__icon" onClick={onClose}>Close</button>
        </div>

        {error && <p className="fn-empty fn-empty--error">{error}</p>}

        <form className="fn-modal__create" onSubmit={handleCreate}>
          <input
            type="text"
            placeholder="Create new label"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <button type="submit" className="fn-card__btn">Add</button>
        </form>

        {loading ? (
          <p className="fn-empty">Loading...</p>
        ) : (
          <ul className="fn-modal__list">
            {labels.length === 0 && <li className="fn-empty">No labels yet.</li>}
            {labels.map((label) => (
              <li key={label.id} className="fn-modal__item">
                {note ? (
                  <label className="fn-modal__check">
                    <input
                      type="checkbox"
                      checked={isAttached(label.id)}
                      onChange={() => handleToggleAttach(label)}
                    />
                    <span>{label.name}</span>
                  </label>
                ) : (
                  <span>{label.name}</span>
                )}
                <button
                  className="fn-card__icon fn-card__icon--danger"
                  onClick={() => handleDeleteLabel(label.id)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default LabelModal;

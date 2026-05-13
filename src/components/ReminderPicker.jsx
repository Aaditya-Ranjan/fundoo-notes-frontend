import { useState } from 'react';
import { setReminder, clearReminder } from '../services/reminderService';
import { extractServerMessage } from '../utils/validators';

// Mini popover-style picker. The parent renders a "Reminder" button and
// passes the open state in; we just render the picker UI when open.
function ReminderPicker({ open, note, onClose, onChanged }) {
  const initial = note?.reminderAt
    ? new Date(note.reminderAt).toISOString().slice(0, 16)
    : '';
  const [value, setValue] = useState(initial);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  if (!open) return null;

  const handleSave = async () => {
    setError('');
    if (!value) {
      setError('Pick a date and time first.');
      return;
    }
    const when = new Date(value);
    if (Number.isNaN(when.getTime())) {
      setError('That date does not look right.');
      return;
    }
    if (when.getTime() < Date.now()) {
      setError('Reminder time is already in the past.');
      return;
    }
    setSaving(true);
    try {
      await setReminder(note.id, when.toISOString());
      onChanged && onChanged();
      onClose();
    } catch (err) {
      setError(extractServerMessage(err, 'Could not save reminder.'));
    } finally {
      setSaving(false);
    }
  };

  const handleClear = async () => {
    setSaving(true);
    try {
      await clearReminder(note.id);
      onChanged && onChanged();
      onClose();
    } catch (err) {
      setError(extractServerMessage(err, 'Could not clear reminder.'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fn-modal" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="fn-modal__panel" onClick={(e) => e.stopPropagation()}>
        <div className="fn-modal__header">
          <h3>Reminder</h3>
          <button className="fn-card__icon" onClick={onClose}>Close</button>
        </div>
        <label className="auth-field">
          <span>When should we remind you?</span>
          <input
            type="datetime-local"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
        </label>
        {error && <p className="fn-empty fn-empty--error">{error}</p>}
        <div className="fn-card__row" style={{ justifyContent: 'flex-end' }}>
          {note?.reminderAt && (
            <button
              className="fn-card__btn fn-card__btn--danger"
              onClick={handleClear}
              disabled={saving}
            >
              Clear reminder
            </button>
          )}
          <button
            className="fn-card__btn"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save reminder'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ReminderPicker;

import { useEffect, useRef, useState } from 'react';

// Controlled, expandable note editor. Closed = a single "Take a note..."
// line. Open = title + body + a Save button.
function NoteEditor({ onCreate }) {
  const [expanded, setExpanded] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [saving, setSaving] = useState(false);
  const rootRef = useRef(null);

  // Click outside to collapse (and auto-save if there is anything written).
  useEffect(() => {
    if (!expanded) return;
    const handleClick = async (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        await commitAndCollapse();
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expanded, title, description]);

  const reset = () => {
    setTitle('');
    setDescription('');
    setExpanded(false);
  };

  const commitAndCollapse = async () => {
    if (!title.trim() && !description.trim()) {
      reset();
      return;
    }
    setSaving(true);
    try {
      await onCreate({ title: title.trim(), description: description.trim() });
      reset();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fn-editor" ref={rootRef}>
      {expanded && (
        <input
          className="fn-editor__title"
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      )}
      <textarea
        className="fn-editor__body"
        placeholder={expanded ? 'Take a note...' : 'Take a note...'}
        value={description}
        onFocus={() => setExpanded(true)}
        onChange={(e) => setDescription(e.target.value)}
        rows={expanded ? 3 : 1}
      />
      {expanded && (
        <div className="fn-editor__actions">
          <button
            type="button"
            className="fn-editor__close"
            onClick={commitAndCollapse}
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Close'}
          </button>
        </div>
      )}
    </div>
  );
}

export default NoteEditor;

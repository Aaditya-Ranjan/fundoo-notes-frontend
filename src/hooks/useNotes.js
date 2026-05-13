import { useCallback, useEffect, useState } from 'react';
import {
  getAllNotes,
  createNote,
  updateNote,
  deleteNote
} from '../services/noteService';
import { extractServerMessage } from '../utils/validators';

// Custom hook that owns the notes list state. Dashboard pages call this
// once and get { notes, loading, error, refresh, add, edit, remove }.
// Keeping this logic out of components makes the components much smaller
// and lets us share the same behavior across pages later.
export default function useNotes() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refresh = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await getAllNotes();
      // Tolerate both `data` (array) and `data.notes` (wrapped).
      const list = Array.isArray(data) ? data : data?.notes || data?.content || [];
      setNotes(list);
    } catch (err) {
      setError(extractServerMessage(err, 'Failed to load notes.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const add = useCallback(async (payload) => {
    const { data } = await createNote(payload);
    // Optimistically prepend the new note so the user sees feedback even
    // before the next refresh.
    if (data) {
      setNotes((prev) => [data, ...prev]);
    } else {
      await refresh();
    }
  }, [refresh]);

  const edit = useCallback(async (id, payload) => {
    const { data } = await updateNote(id, payload);
    setNotes((prev) => prev.map((n) => (n.id === id ? (data || { ...n, ...payload }) : n)));
  }, []);

  const remove = useCallback(async (id) => {
    await deleteNote(id);
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  return { notes, loading, error, refresh, add, edit, remove, setNotes };
}

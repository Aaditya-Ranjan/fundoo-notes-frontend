import { useCallback, useEffect, useState } from 'react';
import {
  getAllNotes,
  createNote,
  updateNote,
  deleteNote,
  togglePin,
  toggleArchive,
  trashNote,
  restoreNote
} from '../services/noteService';
import { extractServerMessage } from '../utils/validators';

export default function useNotes(fetcher = getAllNotes) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refresh = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await fetcher();
      const list = Array.isArray(data) ? data : data?.notes || data?.content || [];
      setNotes(list);
    } catch (err) {
      setError(extractServerMessage(err, 'Failed to load notes.'));
    } finally {
      setLoading(false);
    }
  }, [fetcher]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const add = useCallback(async (payload) => {
    const { data } = await createNote(payload);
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

  // ---- per-note actions ----

  const pin = useCallback(async (note) => {
    await togglePin(note);
    setNotes((prev) =>
      prev.map((n) => (n.id === note.id ? { ...n, pinned: !n.pinned } : n))
    );
  }, []);

  const archive = useCallback(async (note) => {
    await toggleArchive(note);
    // toggling archive should remove the note from whatever list it
    // is currently in. The caller can refresh if needed.
    setNotes((prev) => prev.filter((n) => n.id !== note.id));
  }, []);

  const trash = useCallback(async (note) => {
    await trashNote(note.id);
    setNotes((prev) => prev.filter((n) => n.id !== note.id));
  }, []);

  const restore = useCallback(async (note) => {
    await restoreNote(note.id);
    setNotes((prev) => prev.filter((n) => n.id !== note.id));
  }, []);

  return {
    notes,
    loading,
    error,
    refresh,
    add,
    edit,
    remove,
    pin,
    archive,
    trash,
    restore,
    setNotes
  };
}

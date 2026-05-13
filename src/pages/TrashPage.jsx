import { useCallback } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import NoteList from '../components/NoteList';
import useNotes from '../hooks/useNotes';
import { getTrashedNotes } from '../services/noteService';
import '../styles/Dashboard.css';

function TrashPage() {
  const fetcher = useCallback(() => getTrashedNotes(), []);
  const { notes, loading, error, restore, remove } = useNotes(fetcher);

  return (
    <div className="fn-shell">
      <Navbar />
      <div className="fn-body">
        <Sidebar />
        <main className="fn-main">
          <h3 className="fn-section__heading">Trash</h3>
          <p className="fn-empty" style={{ padding: '4px 0 14px' }}>
            Notes in trash can be restored. Deleting forever cannot be undone.
          </p>
          <NoteList
            notes={notes}
            loading={loading}
            error={error}
            emptyMessage="Trash is empty."
            onRestore={restore}
            onDeleteForever={remove}
          />
        </main>
      </div>
    </div>
  );
}

export default TrashPage;

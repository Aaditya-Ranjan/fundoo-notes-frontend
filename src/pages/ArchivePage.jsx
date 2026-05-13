import { useCallback } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import NoteList from '../components/NoteList';
import useNotes from '../hooks/useNotes';
import { getArchivedNotes } from '../services/noteService';
import '../styles/Dashboard.css';

function ArchivePage() {
  // Pass a custom fetcher to the hook so it pulls the archived list
  // instead of the default active-notes list.
  const fetcher = useCallback(() => getArchivedNotes(), []);
  const { notes, loading, error, archive, trash, edit, remove } = useNotes(fetcher);

  return (
    <div className="fn-shell">
      <Navbar />
      <div className="fn-body">
        <Sidebar />
        <main className="fn-main">
          <h3 className="fn-section__heading">Archive</h3>
          <NoteList
            notes={notes}
            loading={loading}
            error={error}
            emptyMessage="No archived notes yet."
            onEdit={edit}
            onDelete={remove}
            onArchive={archive}
            onTrash={trash}
          />
        </main>
      </div>
    </div>
  );
}

export default ArchivePage;

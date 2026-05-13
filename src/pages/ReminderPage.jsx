import { useCallback } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import NoteList from '../components/NoteList';
import useNotes from '../hooks/useNotes';
import { getReminderNotes } from '../services/reminderService';
import '../styles/Dashboard.css';

function ReminderPage() {
  const fetcher = useCallback(() => getReminderNotes(), []);
  const { notes, loading, error, edit, remove, pin, archive, trash } = useNotes(fetcher);

  // Sort upcoming reminders first.
  const sorted = [...notes].sort((a, b) => {
    const ta = a.reminderAt ? new Date(a.reminderAt).getTime() : 0;
    const tb = b.reminderAt ? new Date(b.reminderAt).getTime() : 0;
    return ta - tb;
  });

  return (
    <div className="fn-shell">
      <Navbar />
      <div className="fn-body">
        <Sidebar />
        <main className="fn-main">
          <h3 className="fn-section__heading">Reminders</h3>
          <NoteList
            notes={sorted}
            loading={loading}
            error={error}
            emptyMessage="No notes have reminders yet."
            onEdit={edit}
            onDelete={remove}
            onPin={pin}
            onArchive={archive}
            onTrash={trash}
          />
        </main>
      </div>
    </div>
  );
}

export default ReminderPage;

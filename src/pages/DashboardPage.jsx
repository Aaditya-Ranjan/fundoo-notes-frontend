import { useMemo, useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import NoteEditor from '../components/NoteEditor';
import NoteList from '../components/NoteList';
import SearchBar from '../components/SearchBar';
import useNotes from '../hooks/useNotes';
import '../styles/Dashboard.css';

function DashboardPage() {
  const {
    notes, loading, error, refresh,
    add, edit, remove, pin, archive, trash
  } = useNotes();
  const [query, setQuery] = useState('');

  // Filter on active notes only. The search matches title or description
  // (case-insensitive). Searching across labels could be added easily by
  // including `n.labels?.some(...)`.
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const active = notes.filter((n) => !n.archived && !n.trashed);
    if (!q) return active;
    return active.filter((n) =>
      (n.title || '').toLowerCase().includes(q) ||
      (n.description || '').toLowerCase().includes(q)
    );
  }, [notes, query]);

  const pinned = visible.filter((n) => n.pinned);
  const others = visible.filter((n) => !n.pinned);

  return (
    <div className="fn-shell">
      <Navbar />
      <div className="fn-body">
        <Sidebar />
        <main className="fn-main">
          <SearchBar value={query} onChange={setQuery} />

          {/* Hide the create-note box while the user is searching, the
              way Google Keep does. */}
          {!query && <NoteEditor onCreate={add} />}

          {pinned.length > 0 && (
            <section className="fn-section">
              <h4 className="fn-section__heading">Pinned</h4>
              <NoteList
                notes={pinned}
                loading={false}
                error=""
                onEdit={edit}
                onDelete={remove}
                onPin={pin}
                onArchive={archive}
                onTrash={trash}
                onReminderChanged={refresh}
                onLabelsChanged={refresh}
              />
            </section>
          )}

          <section className="fn-section">
            {pinned.length > 0 && <h4 className="fn-section__heading">Others</h4>}
            <NoteList
              notes={others}
              loading={loading}
              error={error}
              emptyMessage={
                query
                  ? `No notes matched "${query}".`
                  : 'No notes yet. Use the box above to create your first one.'
              }
              onEdit={edit}
              onDelete={remove}
              onPin={pin}
              onArchive={archive}
              onTrash={trash}
              onReminderChanged={refresh}
              onLabelsChanged={refresh}
            />
          </section>
        </main>
      </div>
    </div>
  );
}

export default DashboardPage;

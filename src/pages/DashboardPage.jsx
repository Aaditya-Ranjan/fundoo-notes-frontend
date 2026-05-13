import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import NoteEditor from '../components/NoteEditor';
import NoteList from '../components/NoteList';
import useNotes from '../hooks/useNotes';
import '../styles/Dashboard.css';

function DashboardPage() {
  const { notes, loading, error, add, edit, remove } = useNotes();

  // The dashboard view is "active" notes - we filter out anything the
  // backend has marked as archived or trashed (defensive, since the
  // backend's main notes endpoint should already do this).
  const activeNotes = notes.filter((n) => !n.archived && !n.trashed);

  // Pinned notes float to the top.
  const pinned = activeNotes.filter((n) => n.pinned);
  const others = activeNotes.filter((n) => !n.pinned);

  return (
    <div className="fn-shell">
      <Navbar />
      <div className="fn-body">
        <Sidebar />
        <main className="fn-main">
          <NoteEditor onCreate={add} />

          {pinned.length > 0 && (
            <section className="fn-section">
              <h4 className="fn-section__heading">Pinned</h4>
              <NoteList notes={pinned} loading={false} error="" onEdit={edit} onDelete={remove} />
            </section>
          )}

          <section className="fn-section">
            {pinned.length > 0 && <h4 className="fn-section__heading">Others</h4>}
            <NoteList
              notes={others}
              loading={loading}
              error={error}
              emptyMessage="No notes yet. Use the box above to create your first one."
              onEdit={edit}
              onDelete={remove}
            />
          </section>
        </main>
      </div>
    </div>
  );
}

export default DashboardPage;

import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import NoteEditor from '../components/NoteEditor';
import NoteList from '../components/NoteList';
import useNotes from '../hooks/useNotes';
import '../styles/Dashboard.css';

function DashboardPage() {
  const { notes, loading, error, add, edit, remove, pin, archive, trash } = useNotes();

  const activeNotes = notes.filter((n) => !n.archived && !n.trashed);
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
              <NoteList
                notes={pinned}
                loading={false}
                error=""
                onEdit={edit}
                onDelete={remove}
                onPin={pin}
                onArchive={archive}
                onTrash={trash}
              />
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
              onPin={pin}
              onArchive={archive}
              onTrash={trash}
            />
          </section>
        </main>
      </div>
    </div>
  );
}

export default DashboardPage;

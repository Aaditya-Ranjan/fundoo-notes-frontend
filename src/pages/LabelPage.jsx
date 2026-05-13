import { useCallback, useState } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import NoteList from '../components/NoteList';
import LabelModal from '../components/LabelModal';
import useNotes from '../hooks/useNotes';
import { getLabels, getNotesByLabel } from '../services/labelService';
import '../styles/Dashboard.css';

function LabelPage() {
  const { labelId } = useParams();
  const [modalOpen, setModalOpen] = useState(false);

  // If a labelId is in the URL, show only notes for that label. Otherwise
  // this page is a "manage labels" landing area.
  const fetcher = useCallback(() => {
    if (labelId) return getNotesByLabel(labelId);
    // No label selected - just return an empty payload so the page
    // renders the manage-labels button instead of trying to load notes.
    return Promise.resolve({ data: [] });
  }, [labelId]);

  const { notes, loading, error, refresh, edit, remove, pin, archive, trash } = useNotes(fetcher);

  return (
    <div className="fn-shell">
      <Navbar />
      <div className="fn-body">
        <Sidebar />
        <main className="fn-main">
          <div className="fn-toolbar">
            <h3 className="fn-section__heading" style={{ margin: 0 }}>
              {labelId ? 'Notes with this label' : 'Labels'}
            </h3>
            <button className="fn-card__btn" onClick={() => setModalOpen(true)}>
              Manage labels
            </button>
          </div>

          {labelId ? (
            <NoteList
              notes={notes}
              loading={loading}
              error={error}
              emptyMessage="No notes have this label yet."
              onEdit={edit}
              onDelete={remove}
              onPin={pin}
              onArchive={archive}
              onTrash={trash}
            />
          ) : (
            <p className="fn-empty">
              Pick a label from the sidebar, or click "Manage labels" to create
              and remove labels.
            </p>
          )}
        </main>
      </div>

      <LabelModal
        open={modalOpen}
        note={null}
        onClose={() => setModalOpen(false)}
        onChanged={refresh}
      />
    </div>
  );
}

export default LabelPage;

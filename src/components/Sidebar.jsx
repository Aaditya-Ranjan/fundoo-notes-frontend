import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { getLabels } from '../services/labelService';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Notes' },
  { to: '/reminders', label: 'Reminders' },
  { to: '/labels',    label: 'Labels'    },
  { to: '/archive',   label: 'Archive'   },
  { to: '/trash',     label: 'Trash'     }
];

function Sidebar() {
  const [labels, setLabels] = useState([]);

  // Pull user-defined labels in the background so the sidebar can list
  // them under the static "Labels" entry. Failures are silent - the
  // sidebar still renders without dynamic labels.
  useEffect(() => {
    let mounted = true;
    getLabels()
      .then(({ data }) => {
        if (!mounted) return;
        const list = Array.isArray(data) ? data : data?.labels || [];
        setLabels(list);
      })
      .catch(() => {});
    return () => { mounted = false; };
  }, []);

  return (
    <aside className="fn-sidebar">
      <nav className="fn-sidebar__nav">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              'fn-sidebar__link' + (isActive ? ' fn-sidebar__link--active' : '')
            }
            end={item.to === '/dashboard'}
          >
            {item.label}
          </NavLink>
        ))}

        {labels.length > 0 && (
          <>
            <div className="fn-sidebar__section-heading">Your labels</div>
            {labels.map((label) => (
              <NavLink
                key={label.id}
                to={`/labels/${label.id}`}
                className={({ isActive }) =>
                  'fn-sidebar__link' + (isActive ? ' fn-sidebar__link--active' : '')
                }
              >
                {label.name}
              </NavLink>
            ))}
          </>
        )}
      </nav>
    </aside>
  );
}

export default Sidebar;

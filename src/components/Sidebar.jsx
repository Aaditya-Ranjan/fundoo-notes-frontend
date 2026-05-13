import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Notes' },
  { to: '/reminders', label: 'Reminders' },
  { to: '/labels',    label: 'Labels'    },
  { to: '/archive',   label: 'Archive'   },
  { to: '/trash',     label: 'Trash'     }
];

function Sidebar() {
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
      </nav>
    </aside>
  );
}

export default Sidebar;

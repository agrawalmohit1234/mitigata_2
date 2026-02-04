import { useRef } from 'react';
import UserList from './UserList';
import { useElementSize } from '../hooks/useElementSize';

const AGE_RANGES = [
  { label: 'All ages', value: 'all' },
  { label: '18-25', value: '18-25' },
  { label: '26-35', value: '26-35' },
  { label: '36-45', value: '36-45' },
  { label: '46-60', value: '46-60' },
  { label: '60+', value: '60+' },
];

const NAME_FILTERS = [
  { label: 'All names', value: 'all' },
  { label: 'A - F', value: 'A-F' },
  { label: 'G - L', value: 'G-L' },
  { label: 'M - R', value: 'M-R' },
  { label: 'S - Z', value: 'S-Z' },
];

const Sidebar = ({
  users,
  loading,
  selectedId,
  checked,
  searchInput,
  ageFilter,
  nameFilter,
  onSearchChange,
  onAgeChange,
  onNameChange,
  onToggle,
  onSelect,
}) => {
  const listRef = useRef(null);
  const { height, width } = useElementSize(listRef.current);

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div>
          <h1>Users</h1>
          <p className="muted">Showing {users.length.toLocaleString()} users</p>
        </div>
        <div className="search">
          <input
            type="text"
            placeholder="Search users..."
            value={searchInput}
            onChange={(event) => onSearchChange(event.target.value)}
            aria-label="Search users"
          />
        </div>
        <div className="filters">
          <select value={ageFilter} onChange={(event) => onAgeChange(event.target.value)}>
            {AGE_RANGES.map((range) => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>
          <select value={nameFilter} onChange={(event) => onNameChange(event.target.value)}>
            {NAME_FILTERS.map((range) => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    <div className="list" ref={listRef}>
      <div className={loading ? 'list-blocked' : undefined}>
        <UserList
          users={users}
          loading={loading}
          selectedId={selectedId}
          checked={checked}
          onToggle={onToggle}
          onSelect={onSelect}
          height={height}
          width={width}
        />
      </div>
      {loading && (
        <div className="list-overlay" role="status" aria-live="polite">
          <div className="spinner" />
          <span>Loading users...</span>
        </div>
      )}
    </div>
  </aside>
  );
};

export default Sidebar;

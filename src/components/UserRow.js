import { memo } from 'react';
import Avatar from './Avatar';

const UserRow = ({
  index,
  style,
  ariaAttributes,
  users,
  selectedId,
  checked,
  onToggle,
  onSelect,
  rowHeight,
}) => {
  const user = users[index];
  if (!user) return null;
  const isActive = user.uid === selectedId;
  return (
    <div
      style={{ ...style, padding: '6px 8px', height: rowHeight }}
      {...ariaAttributes}
    >
      <button
        type="button"
        className={`card ${isActive ? 'active' : ''}`}
        style={{ height: '100%' }}
        onClick={() => onSelect(user.uid)}
      >
        <input
          type="checkbox"
          checked={checked.has(user.uid)}
          onChange={() => onToggle(user.uid)}
          onClick={(event) => event.stopPropagation()}
          aria-label={`Select ${user.fullName}`}
        />
        <Avatar name={user.fullName} />
        <div className="card-body">
          <div className="card-title">{user.fullName}</div>
          <div className="card-subtitle">{user.email}</div>
          <div className="card-tags">
            <span className="tag">{user.company?.title ?? 'Member'}</span>
            <span className={`status ${user.age % 2 === 0 ? 'active' : 'idle'}`}>
              {user.age % 2 === 0 ? 'active' : 'inactive'}
            </span>
          </div>
        </div>
      </button>
    </div>
  );
};

const areEqual = (prev, next) =>
  prev.index === next.index &&
  prev.style === next.style &&
  prev.users === next.users &&
  prev.selectedId === next.selectedId &&
  prev.checked === next.checked;

export default memo(UserRow, areEqual);

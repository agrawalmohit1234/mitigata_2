import { useMemo } from "react";
import { List } from "react-window";
import UserRow from "./UserRow";

const ROW_HEIGHT = 150;
const OVERSCAN = 8;

const UserList = ({
  users,
  loading,
  selectedId,
  checked,
  onToggle,
  onSelect,
  height,
  width,
}) => {
  const rowProps = useMemo(
    () => ({
      users,
      selectedId,
      checked,
      onToggle,
      onSelect,
      rowHeight: ROW_HEIGHT,
    }),
    [users, selectedId, checked, onToggle, onSelect],
  );

  if (loading) {
    return (
      <div className="loader">
        <div className="spinner" />
        <span>Loading users...</span>
      </div>
    );
  }

  if (!users.length) {
    return <div className="empty-state">No users match these filters.</div>;
  }

  const listHeight = height || 480;
  const listWidth = width || 320;

  return (
    <List
      style={{ height: listHeight, width: listWidth }}
      defaultHeight={listHeight}
      defaultWidth={listWidth}
      rowCount={users.length}
      rowHeight={ROW_HEIGHT}
      overscanCount={OVERSCAN}
      rowComponent={UserRow}
      rowProps={rowProps}
    />
  );
};

export default UserList;

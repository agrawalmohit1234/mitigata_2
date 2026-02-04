import { useEffect, useMemo, useState } from 'react';
import './App.css';
import DetailPane from './components/DetailPane';
import SelectionBubble from './components/SelectionBubble';
import Sidebar from './components/Sidebar';
import Toast from './components/Toast';
import { useDebouncedValue } from './hooks/useDebouncedValue';
import { useUsers } from './hooks/useUsers';
import { filterUsers } from './utils/userFilters';

function App() {
  const { users, loading, error } = useUsers();
  const [selectedId, setSelectedId] = useState(null);
  const [checked, setChecked] = useState(() => new Set());
  const [searchInput, setSearchInput] = useState('');
  const [ageFilter, setAgeFilter] = useState('all');
  const [nameFilter, setNameFilter] = useState('all');
  const [toast, setToast] = useState('');

  const search = useDebouncedValue(searchInput, 200);

  const filteredUsers = useMemo(
    () => filterUsers(users, search, ageFilter, nameFilter),
    [users, search, ageFilter, nameFilter]
  );

  useEffect(() => {
    if (!filteredUsers.length) {
      setSelectedId(null);
      return;
    }
    if (!selectedId || !filteredUsers.some((user) => user.uid === selectedId)) {
      setSelectedId(filteredUsers[0].uid);
    }
  }, [filteredUsers, selectedId]);

  useEffect(() => {
    if (error) setToast(error);
  }, [error]);

  const selectedUser =
    filteredUsers.find((user) => user.uid === selectedId) ?? filteredUsers[0] ?? null;

  return (
    <div className="page">
      <Toast message={toast} onClose={() => setToast('')} />
      <Sidebar
        users={filteredUsers}
        loading={loading}
        selectedId={selectedId}
        checked={checked}
        searchInput={searchInput}
        ageFilter={ageFilter}
        nameFilter={nameFilter}
        onSearchChange={setSearchInput}
        onAgeChange={setAgeFilter}
        onNameChange={setNameFilter}
        onSelect={setSelectedId}
        onToggle={(uid) => {
          setChecked((prev) => {
            const next = new Set(prev);
            if (next.has(uid)) next.delete(uid);
            else next.add(uid);
            return next;
          });
        }}
      />
      <DetailPane loading={loading} user={selectedUser} />
      <SelectionBubble count={checked.size} />
    </div>
  );
}

export default App;

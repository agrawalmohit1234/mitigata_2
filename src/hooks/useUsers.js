import { useCallback, useEffect, useState } from 'react';

const API_URL = 'https://dummyjson.com/users?limit=200';
const TARGET_SIZE = 100000;

const enhanceUsers = (users) =>
  users.map((user) => ({
    ...user,
    fullName: `${user.firstName} ${user.lastName}`,
    searchKey: `${user.firstName} ${user.lastName} ${user.email} ${
      user.company?.title ?? ''
    }`.toLowerCase(),
  }));

const buildLargeDataset = (users, targetSize) => {
  if (!users.length) return [];
  const output = new Array(targetSize);
  for (let i = 0; i < targetSize; i += 1) {
    const base = users[i % users.length];
    output[i] = {
      ...base,
      uid: `${base.id}-${i}`,
      displayId: String(i + 1).padStart(6, '0'),
    };
  }
  return output;
};

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      const data = await response.json();
      const enriched = enhanceUsers(data.users ?? []);
      const large = buildLargeDataset(enriched, TARGET_SIZE);
      setUsers(large);
    } catch (err) {
      setError('Unable to load users. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return { users, loading, error, retry: fetchUsers };
};

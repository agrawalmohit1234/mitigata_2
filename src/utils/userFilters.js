const AGE_RANGES = {
  '18-25': (age) => age >= 18 && age <= 25,
  '26-35': (age) => age >= 26 && age <= 35,
  '36-45': (age) => age >= 36 && age <= 45,
  '46-60': (age) => age >= 46 && age <= 60,
  '60+': (age) => age >= 60,
};

const NAME_BUCKETS = {
  'A-F': (name) => /^[A-F]/i.test(name),
  'G-L': (name) => /^[G-L]/i.test(name),
  'M-R': (name) => /^[M-R]/i.test(name),
  'S-Z': (name) => /^[S-Z]/i.test(name),
};

export const filterUsers = (users, search, ageFilter, nameFilter) => {
  if (!users.length) return [];
  const searchValue = search.trim().toLowerCase();
  const ageCheck = AGE_RANGES[ageFilter] ?? (() => true);
  const nameCheck = NAME_BUCKETS[nameFilter] ?? (() => true);
  const filtered = [];
  for (let i = 0; i < users.length; i += 1) {
    const user = users[i];
    if (!ageCheck(user.age)) continue;
    if (!nameCheck(user.firstName)) continue;
    if (searchValue && !user.searchKey.includes(searchValue)) continue;
    filtered.push(user);
  }
  return filtered;
};

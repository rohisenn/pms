// User service for API calls
export const fetchUsers = async () => {
  const res = await fetch('/api/users');
  return res.json();
};

export const addUser = async (user) => {
  const res = await fetch('/api/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(user)
  });
  return res.json();
};

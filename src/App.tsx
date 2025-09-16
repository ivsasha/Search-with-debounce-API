import React, { useEffect, useState } from 'react';
import './App.scss';
import { useDebounce } from 'use-debounce';

export const App: React.FC = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(false);
  const [loader, setLoader] = useState(false);
  const [search, setSearch] = useState('');
  const [searchValue] = useDebounce(search, 1000);

  useEffect(() => {
    setLoader(true);

    fetch(
      `https://jsonplaceholder.typicode.com/users?username_like=${searchValue}`,
    )
      .then(res => {
        if (!res.ok) {
          throw new Error('Network response was not ok');
        }

        return res.json();
      })
      .then(data => {
        setUsers(data);
      })
      .catch(() => {
        setError(true);
      })
      .finally(() => {
        setLoader(false);
      });
  }, [searchValue]);

  return (
    <div>
      <input
        type="text"
        value={search}
        onChange={e => {
          setSearch(e.target.value);
        }}
      />

      {loader && !error && <p>Loading...</p>}
      {!loader && error && <p>Error</p>}
      {!loader && !error && (
        <ul>
          {users.map(user => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

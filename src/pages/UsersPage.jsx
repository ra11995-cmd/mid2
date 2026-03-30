import { useMemo, useState } from "react";
import { useUsers } from "../context/UserContext";
import useDebounce from "../hooks/useDebounce";
import UserForm from "../components/UserForm/UserForm";
import UserCard from "../components/UserCard/UserCard";

function UsersPage() {
  const { users, loading, error } = useUsers();
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);

  const filteredUsers = useMemo(() => {
    if (!debouncedSearch.trim()) {
      return users;
    }

    return users.filter((user) =>
      `${user.name} ${user.surname}`
        .toLowerCase()
        .includes(debouncedSearch.toLowerCase())
    );
  }, [users, debouncedSearch]);

  return (
    <div className="users-page">
      <h1 className="users-page__title">Users</h1>

      <UserForm />

      <input
        className="users-page__search"
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <p className="users-page__message">Loading...</p>}

      {error && <p className="users-page__message users-page__message--error">{error}</p>}

      {!loading && !error && users.length === 0 && (
        <p className="users-page__message">No users yet</p>
      )}

      {!loading && !error && users.length > 0 && filteredUsers.length === 0 && (
        <p className="users-page__message">No users found</p>
      )}

      {!loading && !error && filteredUsers.length > 0 && (
        <div className="users-page__list">
          {filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </div>
  );
}

export default UsersPage;

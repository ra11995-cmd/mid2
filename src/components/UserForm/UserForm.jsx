import { useState, useEffect } from "react";
import { useUsers } from "../../context/UserContext";


export function UserForm() {
  const { addUser } = useUsers();
  const [form, setForm] = useState({
    name: "",
    surname: "",
    email: "",
    age: ""
  });
  const [users, setUsers] = useState([]);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then(res => res.json())
      .then(data => setUsers(data.users))
      .catch(err => console.error(err));
  }, []);

  function handleChange(event) {
    setForm(prev => ({
      ...prev,
      [event.target.name]: event.target.value
    }));
  }

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {newErrors.name = "Name is required";}
    if (!form.surname.trim()) {newErrors.surname = "Surname is required";}
    if (!form.email.includes("@")) {newErrors.email = "Email must contain @";}
    if (Number(form.age) <= 0) {newErrors.age = "Age must be greater than 0";}
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    const newUser = {
      id: Date.now(),
      firstName: form.name,
      lastName: form.surname,
      email: form.email,
      age: Number(form.age),
    };

    addUser(newUser);

    setForm({
      name: "",
      surname: "",
      email: "",
      age: ""
    });

    setErrors({});
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Enter data</h2>

      <input
        type="text"
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Enter your name"
      />
      {errors.name && <p className="error">{errors.name}</p>}

      <input
        type="text"
        name="surname"
        value={form.surname}
        onChange={handleChange}
        placeholder="Enter your surname"
      />
      {errors.surname && <p className="error">{errors.surname}</p>}

      <input
        type="email"
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Enter your email"
      />
      {errors.email && <p className="error">{errors.email}</p>}

      <input
        type="number"
        name="age"
        value={form.age}
        onChange={handleChange}
        placeholder="Enter your age"
      />
      {errors.age && <p className="error">{errors.age}</p>}

      <button type="submit">Add User</button>
    </form>
  );
}

export default UserForm;

  
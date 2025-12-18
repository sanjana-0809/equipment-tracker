
import { useEffect, useState } from 'react';

const empty = { name: '', type: 'Machine', status: 'Active', last_cleaned: '' };

export default function EquipmentForm({ refresh, editing, setEditing }) {
  const [form, setForm] = useState(empty);

  useEffect(() => {
    if (editing) setForm(editing);
  }, [editing]);

  const submit = e => {
    e.preventDefault();
    if (!form.name) return alert('Name required');

    const method = editing ? 'PUT' : 'POST';
    const url = editing
      ? `http://localhost:5000/api/equipment/${editing.id}`
      : 'http://localhost:5000/api/equipment';

    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    }).then(() => {
      setForm(empty);
      setEditing(null);
      refresh();
    });
  };

  return (
    <form onSubmit={submit}>
      <input placeholder="Name" value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })} />

      <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
        <option>Machine</option><option>Vessel</option><option>Tank</option><option>Mixer</option>
      </select>

      <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
        <option>Active</option><option>Inactive</option><option>Under Maintenance</option>
      </select>

      <input type="date" value={form.last_cleaned}
        onChange={e => setForm({ ...form, last_cleaned: e.target.value })} />

      <button type="submit">{editing ? 'Update' : 'Add'}</button>
    </form>
  );
}

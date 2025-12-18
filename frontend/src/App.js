
import { useEffect, useState } from 'react';
import EquipmentForm from './EquipmentForm';

function App() {
  const [equipment, setEquipment] = useState([]);
  const [editing, setEditing] = useState(null);

  const loadData = () => {
    fetch('http://localhost:5000/api/equipment')
      .then(res => res.json())
      .then(setEquipment);
  };

  useEffect(loadData, []);

  const remove = id => {
    fetch(`http://localhost:5000/api/equipment/${id}`, { method: 'DELETE' })
      .then(loadData);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Equipment Tracker</h2>
      <EquipmentForm refresh={loadData} editing={editing} setEditing={setEditing} />

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Name</th><th>Type</th><th>Status</th><th>Last Cleaned</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {equipment.map(e => (
            <tr key={e.id}>
              <td>{e.name}</td>
              <td>{e.type}</td>
              <td>{e.status}</td>
              <td>{e.last_cleaned}</td>
              <td>
                <button onClick={() => setEditing(e)}>Edit</button>
                <button onClick={() => remove(e.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;

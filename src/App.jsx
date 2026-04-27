import { useState } from "react";
import "./App.css";
import QueueForm from "./components/QueueForm";
import QueueDisplay from "./components/QueueDisplay";
import { FaUsers } from "react-icons/fa";

function App() {
  const [queue, setQueue] = useState([]);

  const addToQueue = (customer) => {
    setQueue([...queue, { ...customer, id: Date.now(), status: "waiting" }]);
  };
  const updateStatus = (id, newStatus) => {
    setQueue(queue.map((customer) =>
      customer.id === id ? { ...customer, status: newStatus } : customer,
    ));
  };
  const removeFromQueue = (id) => {
    setQueue(queue.filter((customer) => customer.id !== id));
  };

  return (
    <div className="app-container">
      <div className="header">
        <h1><FaUsers /> Queue Management</h1>
        <p>Manage your customers efficiently.</p>
      </div>

      <div className="main-content">
        <div className="form-section">
          <QueueForm onAdd={addToQueue} />
        </div>
        <div className="display-section">
          <QueueDisplay
            queue={queue}
            onUpdateStatus={updateStatus}
            onRemove={removeFromQueue}
          />
        </div>
      </div>
    </div>
  );
}

export default App;

import { FaUserCircle, FaCheck, FaPlay, FaTrash, FaListAlt } from "react-icons/fa";
import { MdHomeRepairService } from "react-icons/md";

function QueueDisplay({ queue, onUpdateStatus, onRemove }) {
  if (queue.length === 0) {
    return (
      <div className="empty-state">
        <FaListAlt />
        <p>The queue is currently empty.</p>
      </div>
    );
  }

  return (
    <div>
      <h2>Current Queue ({queue.length})</h2>
      <div className="queue-list">
        {queue.map((item) => (
          <div key={item.id} className="queue-item">
            <div className="queue-item-header">
              <div className="queue-item-info">
                <h3><FaUserCircle className="icon" /> {item.name}</h3>
                <p><MdHomeRepairService className="icon" /> {item.service}</p>
              </div>
              <span className={`status-badge status-${item.status}`}>
                {item.status}
              </span>
            </div>

            <div className="queue-item-actions">
              {item.status === "waiting" && (
                <button 
                  className="action-btn btn-serve"
                  onClick={() => onUpdateStatus(item.id, "serving")}
                >
                  <FaPlay /> Serve
                </button>
              )}
              {item.status === "serving" && (
                <button 
                  className="action-btn btn-complete"
                  onClick={() => onUpdateStatus(item.id, "completed")}
                >
                  <FaCheck /> Complete
                </button>
              )}

              <button 
                className="action-btn btn-remove"
                onClick={() => onRemove(item.id)}
                title="Remove from queue"
              >
                <FaTrash />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default QueueDisplay;

import { useState } from "react";
import { FaUserPlus } from "react-icons/fa";

function QueueForm({ onAdd }) {
  const [name, setName] = useState("");
  const [service, setService] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!service) newErrors.service = "Please select a service";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onAdd({ name, service });
    setName("");
    setService("");
    setErrors({});
  };

  return (
    <div>
      <h2>Add Customer</h2>
      <form onSubmit={handleSubmit} className="queue-form">
        <div className="input-group">
          <label htmlFor="name">Customer Name</label>
          <input 
            type="text" 
            id="name"
            value={name}
            placeholder="Enter full name"
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors({...errors, name: null});
            }} 
          />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>

        <div className="input-group">
          <label htmlFor="service">Service Required</label>
          <select 
            id="service"
            name="service" 
            value={service}
            onChange={(e) => {
              setService(e.target.value);
              if (errors.service) setErrors({...errors, service: null});
            }}
          >
            <option value="">Select Service</option>
            <option value="consultation">Consultation</option>
            <option value="payment">Payment</option>
            <option value="support">Support</option>
          </select>
          {errors.service && <span className="error-text">{errors.service}</span>}
        </div>

        <button type="submit" className="submit-btn">
          <FaUserPlus /> Add to Queue
        </button>
      </form>
    </div>
  );
}

export default QueueForm;

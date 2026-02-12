import React, { useState, useEffect } from 'react';
import { Plane, Plus, Trash2, MapPin, NotepadText } from 'lucide-react';
import './TravelList.css';

const TravelList = () => {
  const [plans, setPlans] = useState(() => {
    const savedPlans = localStorage.getItem('world_explorer_plans');
    return savedPlans ? JSON.parse(savedPlans) : [];
  });
  
  const [country, setCountry] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    localStorage.setItem('world_explorer_plans', JSON.stringify(plans));
  }, [plans]);

  const addPlan = (e) => {
    e.preventDefault();
    if (!country.trim()) return;
    
    const newPlan = {
      id: Date.now(),
      country: country,
      note: note,
      date: new Date().toLocaleDateString()
    };
    
    setPlans([newPlan, ...plans]);
    setCountry("");
    setNote("");
  };

  const deletePlan = (id) => {
    setPlans(plans.filter(plan => plan.id !== id));
  };

  return (
    <div className="travel-page">
      <div className="travel-container">
        <header className="travel-header">
          <Plane className="plane-icon" size={40} />
          <h1>Travel Planner</h1>
          <p>Map out your future adventures and keep track of your goals.</p>
        </header>

        <form className="plan-form" onSubmit={addPlan}>
          <div className="input-group">
            <MapPin size={18} />
            <input 
              type="text" 
              placeholder="Destination (e.g. Switzerland)" 
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <NotepadText size={18} />
            <input 
              type="text" 
              placeholder="Notes (e.g. Hiking in the Alps)" 
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>
          <button type="submit" className="add-btn">
            <Plus size={20} /> Add to List
          </button>
        </form>

        <div className="plans-grid">
          {plans.length === 0 ? (
            <div className="no-plans">
              <p>Your itinerary is empty. Where to next?</p>
            </div>
          ) : (
            plans.map(plan => (
              <div key={plan.id} className="plan-card">
                <div className="plan-content">
                  <h3>{plan.country}</h3>
                  <p className="plan-note">{plan.note}</p>
                  <span className="plan-date">Added on {plan.date}</span>
                </div>
                <button 
                  className="delete-btn" 
                  onClick={() => deletePlan(plan.id)}
                  title="Delete Plan"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default TravelList;
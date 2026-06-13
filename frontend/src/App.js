import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [missionName, setMissionName] = useState("");
  const [destination, setDestination] = useState("");
  const [launchYear, setLaunchYear] = useState("");
  const [status, setStatus] = useState("");
  const [missions, setMissions] = useState([]);

  // Fetch all missions
  useEffect(() => {
    fetchMissions();
  }, []);

  const fetchMissions = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/missions"
      );
      setMissions(response.data);
    } catch (error) {
      console.log("Error fetching missions:", error);
    }
  };

  // Add Mission
  const addMission = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/missions", {
        missionName,
        destination,
        launchYear,
        status,
      });

      alert("Mission Added Successfully!");

      setMissionName("");
      setDestination("");
      setLaunchYear("");
      setStatus("");

      fetchMissions();
    } catch (error) {
      console.log("Error adding mission:", error);
    }
  };

  // Delete Mission
  const deleteMission = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/missions/${id}`
      );

      fetchMissions();
    } catch (error) {
      console.log("Error deleting mission:", error);
    }
  };

  return (
    <div className="container">
      <h1 className="title">🚀 Space Mission Tracker</h1>

      <form className="form-card" onSubmit={addMission}>
        <input
          type="text"
          placeholder="Mission Name"
          value={missionName}
          onChange={(e) => setMissionName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Launch Year"
          value={launchYear}
          onChange={(e) => setLaunchYear(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          required
        />

        <button className="add-btn" type="submit">
          Add Mission
        </button>
      </form>

      <h2 className="section-title">Mission List</h2>

      {missions.length === 0 ? (
        <p className="empty">No missions available.</p>
      ) : (
        missions.map((mission) => (
          <div className="mission-card" key={mission._id}>
            <h3>{mission.missionName}</h3>

            <p>
              <strong>Destination:</strong>{" "}
              {mission.destination}
            </p>

            <p>
              <strong>Launch Year:</strong>{" "}
              {mission.launchYear}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {mission.status}
            </p>

            <button
              className="delete-btn"
              onClick={() =>
                deleteMission(mission._id)
              }
            >
              Delete Mission
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;
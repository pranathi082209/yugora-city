
import { useState } from "react";

type GovernmentLoginProps = {
  onBack: () => void;
};

function GovernmentLogin({ onBack }: GovernmentLoginProps) {
  const [officialId, setOfficialId] = useState("");
  const [password, setPassword] = useState("");
  const [department, setDepartment] = useState("");

  return (
    <main className="government-page">
      <div className="government-card">
        <button className="back-button" onClick={onBack}>
          ← Back to YUGORA
        </button>

        <div className="government-icon">🏛️</div>

        <h1>Government Portal</h1>
        <p className="government-subtitle">
          Secure access for authorized government personnel.
        </p>

        <form onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="department">Department</label>
          <select
            id="department"
            value={department}
            onChange={(event) => setDepartment(event.target.value)}
            required
          >
            <option value="">Select your department</option>
            <option value="police">Police Department</option>
            <option value="health">Health Department</option>
            <option value="municipal">Municipal Corporation</option>
            <option value="fire">Fire and Emergency Services</option>
            <option value="water">Water Department</option>
            <option value="electricity">Electricity Department</option>
            <option value="transport">Transport Department</option>
          </select>

          <label htmlFor="officialId">Official Employee ID</label>
          <input
            id="officialId"
            type="text"
            value={officialId}
            onChange={(event) => setOfficialId(event.target.value)}
            placeholder="Enter your department-issued ID"
            autoComplete="username"
            required
          />

          <label htmlFor="governmentPassword">Password</label>
          <input
            id="governmentPassword"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
            autoComplete="current-password"
            required
          />

          <button type="submit" disabled className="government-submit">
            Authentication setup pending
          </button>
        </form>

        <p className="security-note">
          Government accounts are created and assigned by authorized
          department administrators. An official ID alone does not
          grant access.
        </p>

        <p className="access-note">
          Don't have an account? Contact your department administrator.
        </p>
      </div>
    </main>
  );
}

export default GovernmentLogin;
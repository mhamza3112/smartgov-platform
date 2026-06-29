function Dashboard() {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Citizen Dashboard</h1>
      <p>Track services, complaints, and notifications from one place.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
        <div style={{ padding: '1rem', background: 'white', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
          <h3>Applications</h3>
          <p>3 active submissions</p>
        </div>
        <div style={{ padding: '1rem', background: 'white', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
          <h3>Complaints</h3>
          <p>2 pending reviews</p>
        </div>
        <div style={{ padding: '1rem', background: 'white', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
          <h3>Documents</h3>
          <p>5 uploaded</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

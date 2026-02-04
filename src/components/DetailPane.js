import Avatar from "./Avatar";

const DetailPane = ({ loading, user }) => (
  <main className="detail">
    {loading ? (
      <div className="detail-loader">
        <div className="spinner large" />
        <span>Preparing details...</span>
      </div>
    ) : user ? (
      <div className="detail-card">
        <div className="detail-header">
          <Avatar name={user.fullName} />
          <div>
            <h2>{user.fullName}</h2>
            <div className="detail-meta">
              <span className={`status-pill ${user.age % 2 === 0 ? 'active' : 'idle'}`}>
                {user.age % 2 === 0 ? 'active' : 'inactive'}
              </span>
              <p className="muted">ID: #{user.displayId}</p>
            </div>
          </div>
        </div>
        <div className="detail-grid">
          <div style={{ display: "flex", flexWrap: "wrap" }}>
            <span className="label">Email</span>
            <p>{user.email}</p>
          </div>
          <div>
            <span className="label">Role</span>
            <p>{user.company?.title ?? "Member"}</p>
          </div>
          <div>
            <span className="label">Department</span>
            <p>{user.company?.department ?? "Operations"}</p>
          </div>
          <div>
            <span className="label">Age</span>
            <p>{user.age}</p>
          </div>
          <div>
            <span className="label">Phone</span>
            <p>{user.phone}</p>
          </div>
          <div>
            <span className="label">Address</span>
            <p>
              {user.address?.address}, {user.address?.city}
            </p>
          </div>
        </div>
        <div className="detail-note">
          {user.fullName} is part of {user.company?.department ?? "the team"}{" "}
          and currently holds the position of {user.company?.title ?? "member"}.
          Their profile is marked {user.age % 2 === 0 ? "active" : "inactive"}.
        </div>
      </div>
    ) : (
      <div className="detail-empty">Select a user to view more details.</div>
    )}
  </main>
);

export default DetailPane;

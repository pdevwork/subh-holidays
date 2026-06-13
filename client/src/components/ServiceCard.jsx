export default function ServiceCard({ icon: Icon, title, description }) {
  return (
    <div className="service-card">
      <div className="service-card-icon">
        <Icon size={28} />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

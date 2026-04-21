export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container py-4">
        <p>© {new Date().getFullYear()} AgentClinic. All agents seen by appointment.</p>
      </div>
    </footer>
  );
}

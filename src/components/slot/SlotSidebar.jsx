export default function SlotSidebar({ providers }) {
  return (
    <div className="slot-sidebar">
      {providers.map((provider) => (
        <button key={provider} className="provider-btn">
          {provider}
        </button>
      ))}
    </div>
  );
}
import "./casino-sidebar.css";

const CasinoSidebar = ({
  providers,
  selectedProvider,
  onProviderChange,
}) => {
  return (
    <div className="casino-sidebar">

      {providers.map((item) => (
        <div
          key={item.id}
          className={`casino-sidebar-card ${
            selectedProvider === item.id ? "active" : ""
          }`}
          onClick={() => onProviderChange(item)}
        >
          <img
            src={item.image}
            alt={item.name}
          />

          <span>{item.name}</span>
        </div>
      ))}
    </div>
  );
};

export default CasinoSidebar;
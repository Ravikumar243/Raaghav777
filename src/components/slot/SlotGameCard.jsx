export default function SlotGameCard({ game }) {
  return (
    <div className="slot-card">
      <img src={game.image} alt={game.name} />
    </div>
  );
}
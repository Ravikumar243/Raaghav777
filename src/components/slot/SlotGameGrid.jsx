import SlotGameCard from "./SlotGameCard";

export default function SlotGameGrid({ games }) {
  return (
    <div className="slot-grid">
      {games.map((game) => (
        <SlotGameCard key={game.id} game={game} />
      ))}
    </div>
  );
}
import TradeItem from './TradeItem';

interface Trade {
  id: string;
  photo: string;
  pair: string;
  timeframe: string;
  entryPrice: number;
  exitPrice: number;
  date: string;
}

interface TradeListProps {
  trades: Trade[];
}

function TradeList({ trades }: TradeListProps) {
  if (trades.length === 0) {
    return <p>No trades added yet.</p>;
  }

  return (
    <div>
      {trades.map(trade => (
        <TradeItem key={trade.id} trade={trade} />
      ))}
    </div>
  );
}

export default TradeList;

import { useState } from 'react';

interface Trade {
  id: string;
  photo: string;
  pair: string;
  timeframe: string;
  entryPrice: number;
  exitPrice: number;
  date: string;
}

interface TradeItemProps {
  trade: Trade;
}

function TradeItem({ trade }: TradeItemProps) {
  const [showPhoto, setShowPhoto] = useState(false);

  return (
    <div className="trade-item">
      <h3>Trade #{trade.id.slice(-4)}</h3>
      <p><strong>Pair:</strong> {trade.pair}</p>
      <p><strong>Timeframe:</strong> {trade.timeframe}</p>
      <p><strong>Entry Price:</strong> {trade.entryPrice}</p>
      <p><strong>Exit Price:</strong> {trade.exitPrice}</p>
      <p><strong>Date:</strong> {new Date(trade.date).toLocaleDateString()}</p>
      {showPhoto && <img src={trade.photo} alt="Trade screenshot" />}
      <button onClick={() => setShowPhoto(!showPhoto)}>
        {showPhoto ? 'Hide Photo' : 'Show Photo'}
      </button>
    </div>
  );
}

export default TradeItem;

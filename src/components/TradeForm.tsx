import { useState, useRef } from 'react';

interface Trade {
  id: string;
  photo: string;
  pair: string;
  timeframe: string;
  entryPrice: number;
  exitPrice: number;
  date: string;
}

interface TradeFormProps {
  onAddTrade: (trade: Trade) => void;
}

const pairs = ['EUR/USD', 'GBP/USD', 'USD/JPY', 'AUD/USD', 'USD/CAD', 'USD/CHF', 'US30', 'NAS100', 'GER30', 'XAUUSD'];
const timeframes = ['1M', '5M', '15M', '30M', '1H', '4H', '1D', '1W'];

function TradeForm({ onAddTrade }: TradeFormProps) {
  const [photo, setPhoto] = useState<string>('');
  const [pair, setPair] = useState<string>('');
  const [timeframe, setTimeframe] = useState<string>('');
  const [entryPrice, setEntryPrice] = useState<number>(0);
  const [exitPrice, setExitPrice] = useState<number>(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setPhoto(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!photo || !pair || !timeframe || entryPrice <= 0 || exitPrice <= 0) {
      alert('Please fill all fields with valid values (prices > 0).');
      return;
    }
    const newTrade: Trade = {
      id: Date.now().toString(),
      photo,
      pair,
      timeframe,
      entryPrice,
      exitPrice,
      date: new Date().toISOString(),
    };
    onAddTrade(newTrade);
    // Reset form
    setPhoto('');
    setPair('');
    setTimeframe('');
    setEntryPrice(0);
    setExitPrice(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Trade Photo: </label>
        <input ref={fileInputRef} type="file" accept="image/*" onChange={handlePhotoChange} required />
      </div>
      <div>
        <label>Currency Pair: </label>
        <select value={pair} onChange={(e) => setPair(e.target.value)} required>
          <option value="">Select Pair</option>
          {pairs.map(p => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>
      <div>
        <label>Timeframe: </label>
        <select value={timeframe} onChange={(e) => setTimeframe(e.target.value)} required>
          <option value="">Select Timeframe</option>
          {timeframes.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>
      <div>
        <label>Entry Price: </label>
        <input type="number" step="0.00001" value={entryPrice || ''} onChange={(e) => setEntryPrice(e.target.value ? parseFloat(e.target.value) : 0)} required />
      </div>
      <div>
        <label>Exit Price: </label>
        <input type="number" step="0.00001" value={exitPrice || ''} onChange={(e) => setExitPrice(e.target.value ? parseFloat(e.target.value) : 0)} required />
      </div>
      <button type="submit">Add Trade</button>
    </form>
  );
}

export default TradeForm;

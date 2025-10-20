import { useState, useEffect } from 'react'
import TradeForm from './components/TradeForm'
import TradeList from './components/TradeList'
import './App.css'

interface Trade {
  id: string;
  photo: string;
  pair: string;
  timeframe: string;
  entryPrice: number;
  exitPrice: number;
  date: string;
}

function App() {
  const [trades, setTrades] = useState<Trade[]>([]);

  useEffect(() => {
    const savedTrades = localStorage.getItem('trades');
    if (savedTrades) {
      setTrades(JSON.parse(savedTrades));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('trades', JSON.stringify(trades));
  }, [trades]);

  const addTrade = (newTrade: Trade) => {
    setTrades(prev => [...prev, newTrade]);
  };

  return (
    <div className="app">
      <h1>Forex Trading Journal</h1>
      <TradeForm onAddTrade={addTrade} />
      <TradeList trades={trades} />
    </div>
  );
}

export default App

import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/items')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((data) => {
        setItems(data.items);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Python Web App Template</h1>
        <p>React.js Frontend + FastAPI Backend</p>
      </header>
      <main className="App-main">
        <h2>Items from API</h2>
        {loading && <p>Loading...</p>}
        {error && <p className="error">Error: {error}</p>}
        {!loading && !error && (
          <ul className="items-list">
            {items.map((item) => (
              <li key={item.id} className="item">
                <strong>{item.name}</strong>
                <span>{item.description}</span>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}

export default App;

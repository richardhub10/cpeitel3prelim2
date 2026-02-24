import { useState } from 'react';
import { skillList } from './data.js';

function App() {
  const [index, setIndex] = useState(0);
  const current = skillList[index];

  const goPrev = () => {
    setIndex((prev) => (prev - 1 + skillList.length) % skillList.length);
  };

  const goNext = () => {
    setIndex((prev) => (prev + 1) % skillList.length);
  };

  return (
    <div className="app">
      <div className="card">
        <header className="card-header">
          <h1>10 Things that Require Zero Talent</h1>
          <p className="subtitle">by Richard Ken Magat</p>
        </header>

        <main className="card-body">
          <div className="image-wrapper">
            <img src={current.url} alt={current.alt} />
          </div>

          <h2 className="skill-title">{current.thing}</h2>
          <p className="skill-detail">{current.detail}</p>
        </main>

        <footer className="card-footer">
          <button onClick={goPrev} className="nav-button">
            BACK
          </button>
          <span className="counter">
            {index + 1} / {skillList.length}
          </span>
          <button
            onClick={goNext}
            className="nav-button primary"
          >
            NEXT
          </button>
        </footer>
      </div>
    </div>
  );
}

export default App;

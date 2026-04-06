import React, { useState, useCallback, useEffect } from 'react';
import './index.css';
import kissSvg from './assets/kiss.svg';

const Header = () => (
  <header className="site-header">
    <div className="logo-pm">PM</div>
    <div className="header-date">02-17-2026</div>
  </header>
);

const Polaroid = ({ id, x, y, rotate, imageSrc, onRemove }) => {
  const [isDissolving, setIsDissolving] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setIsDissolving(true), 5000);
    let removeTimer;
    if (isDissolving) removeTimer = setTimeout(() => onRemove(id), 1200);
    return () => { clearTimeout(timer); clearTimeout(removeTimer); };
  }, [id, isDissolving, onRemove]);

  return (
    <div className={`polaroid-frame ${isDissolving ? 'dissolving' : ''}`} style={{ left: `${x}px`, top: `${y}px`, transform: `rotate(${rotate}deg)` }}>
      {imageSrc ? (
        <img src={imageSrc} alt="Memory" className="polaroid-image" />
      ) : (
        <div className="polaroid-image">
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', color: '#999', fontSize: '0.8rem', textAlign: 'center', padding: '10px' }}>
            Add photo in userPhotos array!
          </div>
        </div>
      )}
    </div>
  );
};

const FlyingHeart = ({ id, onRemove }) => {
  useEffect(() => {
    const timer = setTimeout(() => onRemove(id), 12000);
    return () => clearTimeout(timer);
  }, [id, onRemove]);

  return (
    <div className="heart-parent">
      <div className="heart-3d-wrap">
        <div className="heart-layer heart-layer-back"></div>
        <div className="heart-layer heart-layer-mid"></div>
        <div className="heart-layer heart-layer-front"></div>
      </div>
      <div className="banner">Porshy love Micha &lt;3</div>
    </div>
  );
};

const KissMark = ({ id, x, y, onRemove }) => {
  useEffect(() => {
    const timer = setTimeout(() => onRemove(id), 4000);
    return () => clearTimeout(timer);
  }, [id, onRemove]);

  return (
    <div className="kiss-container" style={{ left: `${x}px`, top: `${y}px`, transform: 'translate(-50%, -50%)' }}>
      <img src={kissSvg} alt="Kiss" className="kiss-image" />
      <div className="kiss-text">I love you - Portia</div>
    </div>
  );
};

const Letter = ({ content, variant, onClose }) => {
  const isAntique = variant === 'antique';
  const displayContent = isAntique ? "I will always love you" : content;
  const signature = isAntique ? "- Portia" : null;

  return (
    <div className="letter-overlay">
      <div className={`letter-card ${variant || ''}`}>
        <div className="letter-content">{isAntique ? displayContent : `"${displayContent}"`}</div>
        {isAntique && <div className="letter-signature">{signature}</div>}

        {isAntique ? (
          <button className="btn-wax-seal" onClick={onClose} aria-label="Close Letter">
            PM
          </button>
        ) : (
          <button className="btn-close-letter" onClick={onClose}>Close with Love</button>
        )}
      </div>
    </div>
  );
};

function App() {
  const [polaroids, setPolaroids] = useState([]);
  const [hearts, setHearts] = useState([]);
  const [kisses, setKisses] = useState([]);
  const [movingPos, setMovingPos] = useState(null);
  const [clickCount, setClickCount] = useState(0);
  const [showLetter, setShowLetter] = useState(false);
  const [activeLetter, setActiveLetter] = useState('');
  const [letterVariant, setLetterVariant] = useState('');
  const [photoIndex, setPhotoIndex] = useState(0);

  const letters = [
    'You’re my favorite person to do nothing with.',
    'Thank you for being my person',
    'I’m so proud of everything you’re doing.',
    'You make my heart skip a beat',
    'I love the way you make me laugh.',
    'You’re the best thing that ever happened to me.',
    'I’m always on your side, no matter what.',
    'I can’t wait to spend my whole life with you',
    'You’re my home, Micha.',
    'I love you always, in all ways.',
    'I love everything that is wrong with you'
  ];

  // Vite automatically finds all your .jpeg files in src/assets/photos
  const photoModules = import.meta.glob('./assets/photos/*.jpeg', { eager: true, as: 'url' });
  const userPhotos = Object.values(photoModules);

  const handleThrow = () => {
    setPolaroids((prev) => {
      if (prev.length >= 20) return prev;

      const x = Math.random() * (window.innerWidth - 300) + 150;
      const y = Math.random() * (window.innerHeight - 300) + 150;
      const rotate = Math.random() * 60 - 30;

      // Select the next photo from the array if available
      const currentPhoto = userPhotos.length > 0 ? userPhotos[photoIndex % userPhotos.length] : null;
      setPhotoIndex(prev => prev + 1);

      return [...prev, { id: Date.now(), x, y, rotate, imageSrc: currentPhoto }];
    });
  };

  const handleHeart = () => setHearts(p => [...p, { id: Date.now() }]);
  const handleKiss = () => {
    const x = Math.random() * (window.innerWidth - 200) + 100;
    const y = Math.random() * (window.innerHeight - 200) + 100;
    setKisses(p => [...p, { id: Date.now(), x, y }]);
  };

  const handleMovingClick = () => {
    if (clickCount < 4) {
      setMovingPos({ x: Math.random() * 80 + 10, y: Math.random() * 80 + 10 });
      setClickCount(prev => prev + 1);
    } else {
      setActiveLetter(letters[Math.floor(Math.random() * letters.length)]);
      setLetterVariant('');
      setShowLetter(true);
      setClickCount(0);
      setMovingPos(null);
    }
  };

  const handlePermanentLetter = () => {
    setActiveLetter("I will always love you - Portia");
    setLetterVariant('antique');
    setShowLetter(true);
  };

  const removePolaroid = (id) => setPolaroids(prev => prev.filter(p => p.id !== id));
  const removeHeart = (id) => setHearts(prev => prev.filter(h => h.id !== id));
  const removeKiss = (id) => setKisses(prev => prev.filter(k => k.id !== id));

  return (
    <div className="app-container">
      <Header />
      <div className="polaroid-overlay">{polaroids.map(p => <Polaroid key={p.id} {...p} onRemove={removePolaroid} />)}</div>
      {hearts.map(h => <FlyingHeart key={h.id} id={h.id} onRemove={removeHeart} />)}
      {kisses.map(k => <KissMark key={k.id} {...k} onRemove={removeKiss} />)}

      {showLetter && <Letter content={activeLetter} variant={letterVariant} onClose={() => setShowLetter(false)} />}

      <section className="hero">
        <h1>I'm bored and I love you so deal with this</h1>
        <div className="section-next">
          <p className="instruction-text">Click on any button to find out what it does</p>
          <div className="button-group">
            <button className="btn-click-me" onClick={handleThrow}>Click me</button>
            <button className="btn-click-me" onClick={handleHeart}>Click me</button>
            <button className="btn-click-me" onClick={handleKiss}>Click me</button>

            <button
              className={`btn-click-me ${movingPos ? 'btn-moving' : ''}`}
              style={movingPos ? { left: `${movingPos.x}%`, top: `${movingPos.y}%`, transform: 'translate(-50%, -50%)' } : {}}
              onClick={handleMovingClick}
            >
              Click me
            </button>

            <button className="btn-click-me" onClick={handlePermanentLetter}>Click me</button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;

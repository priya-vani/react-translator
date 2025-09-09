import './App.css';
import { useState } from 'react';

function App() {
  const [text, setText] = useState('');
  const [translated, setTranslated] = useState('');
  const [targetLang, setTargetLang] = useState('es');

  const handleTranslate = async () => {
    if (!text.trim()) {
      setTranslated('Please enter some text to translate.');
      return;
    }

    // Simulated translation logic
    const mockTranslations = {
      es: 'Hola',
      fr: 'Bonjour',
      hi: 'नमस्ते',
      de: 'Hallo',
      ar: 'مرحبا'
    };

    const output = mockTranslations[targetLang] || `(Mock) Translated '${text}' to ${targetLang}`;
    setTranslated(output);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h2>Translator App</h2>

        <textarea
          rows="4"
          cols="50"
          placeholder="Enter text in English"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <br /><br />

        <label>Select Language: </label>
        <select value={targetLang} onChange={(e) => setTargetLang(e.target.value)}>
          <option value="es">Spanish</option>
          <option value="fr">French</option>
          <option value="hi">Hindi</option>
          <option value="de">German</option>
          <option value="ar">Arabic</option>
        </select>

        <br /><br />

        <button onClick={handleTranslate}>Translate</button>

        <h3>Translation:</h3>
        <div className="translation-box">{translated}</div>

        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;

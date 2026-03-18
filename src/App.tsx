import { useState } from 'react';
import { Settings, Play, BookOpen, Brain, Database, Layers } from 'lucide-react';
import { Exercise } from './components/Exercise';
import { questions } from './data/questions';

function App() {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('gemini_api_key') || '');
  const [showSettings, setShowSettings] = useState(false);
  const [activeTopic, setActiveTopic] = useState<'oop' | 'db' | 'ki' | 'algo' | null>(null);

  const saveApiKey = () => {
    localStorage.setItem('gemini_api_key', apiKey);
    setShowSettings(false);
  };

  const startExercise = (topic: 'oop' | 'db' | 'ki' | 'algo') => {
    if (!apiKey) {
      alert('Bitte gib zuerst deinen Gemini API-Key in den Einstellungen ein.');
      setShowSettings(true);
      return;
    }
    setActiveTopic(topic);
  };

  if (activeTopic) {
    const filteredQuestions = questions.filter(q => q.topic === activeTopic);
    return (
      <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setActiveTopic(null)}>
              <Brain className="w-8 h-8 text-indigo-600" />
              <h1 className="text-xl font-bold text-gray-800">Abitur-Trainer 2026</h1>
            </div>
            <button 
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors"
            >
              <Settings className="w-6 h-6" />
            </button>
          </div>
        </header>
        <Exercise 
          questions={filteredQuestions} 
          onBack={() => setActiveTopic(null)} 
          apiKey={apiKey} 
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Brain className="w-8 h-8 text-indigo-600" />
            <h1 className="text-xl font-bold text-gray-800">Abitur-Trainer 2026</h1>
          </div>
          <button 
            onClick={() => setShowSettings(!showSettings)}
            className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors"
          >
            <Settings className="w-6 h-6" />
          </button>
        </div>
      </header>

      {showSettings && (
        <div className="bg-indigo-50 border-b border-indigo-100 p-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-lg font-semibold text-indigo-900 mb-2">Einstellungen</h2>
            <div className="flex flex-col sm:flex-row gap-3">
              <input 
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Google Gemini API Key eingeben..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
              />
              <button 
                onClick={saveApiKey}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
              >
                Speichern
              </button>
            </div>
            <p className="text-sm text-indigo-700 mt-2">
              Dein API-Key wird nur lokal in deinem Browser gespeichert und direkt für die Auswertung deiner Antworten an Google gesendet.
            </p>
          </div>
        </div>
      )}

      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
            Bereite dich optimal auf dein <span className="text-indigo-600">Informatik-Abitur</span> vor.
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
            Wähle ein Themengebiet und trainiere mit KI-gestützter Auswertung. Beinhaltet Aufgaben aus echten Übungsklausuren und Materialien.
          </p>
          {!apiKey && (
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 inline-block text-left mb-8 rounded-r-lg">
              <div className="flex">
                <div className="flex-shrink-0">
                  <Settings className="h-5 w-5 text-yellow-400" />
                </div>
                <div className="ml-3">
                  <p className="text-sm text-yellow-700">
                    Bitte füge oben in den Einstellungen deinen Gemini API-Key hinzu, um die Aufgaben auswerten zu lassen.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {/* Card 1: OOP & UML */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow group cursor-pointer" onClick={() => startExercise('oop')}>
            <div className="p-8">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                <Layers className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">OOP & UML</h3>
              <p className="text-gray-600 mb-6 h-12">
                Klassendiagramme, Sequenzdiagramme, Polymorphie und abstrakte Klassen.
              </p>
              <button className="w-full py-3 bg-gray-50 hover:bg-gray-100 text-gray-800 font-semibold rounded-xl border border-gray-200 transition-colors flex items-center justify-center space-x-2">
                <Play className="w-4 h-4" />
                <span>Aufgaben starten</span>
              </button>
            </div>
          </div>

          {/* Card 2: Datenbanken */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow group cursor-pointer" onClick={() => startExercise('db')}>
            <div className="p-8">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-emerald-600 transition-colors">
                <Database className="w-6 h-6 text-emerald-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Datenbanken & SQL</h3>
              <p className="text-gray-600 mb-6 h-12">
                ER-Modelle (3. NF), SQL-Abfragen und Normalisierung von Tabellen.
              </p>
              <button className="w-full py-3 bg-gray-50 hover:bg-gray-100 text-gray-800 font-semibold rounded-xl border border-gray-200 transition-colors flex items-center justify-center space-x-2">
                <Play className="w-4 h-4" />
                <span>Aufgaben starten</span>
              </button>
            </div>
          </div>

          {/* Card 3: Künstliche Intelligenz */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow group cursor-pointer" onClick={() => startExercise('ki')}>
            <div className="p-8">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-purple-600 transition-colors">
                <Brain className="w-6 h-6 text-purple-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Künstliche Intelligenz</h3>
              <p className="text-gray-600 mb-6 h-12">
                Neuronale Netze (Softmax), K-Means Clustering und Min-Max/Alpha-Beta.
              </p>
              <button className="w-full py-3 bg-gray-50 hover:bg-gray-100 text-gray-800 font-semibold rounded-xl border border-gray-200 transition-colors flex items-center justify-center space-x-2">
                <Play className="w-4 h-4" />
                <span>Aufgaben starten</span>
              </button>
            </div>
          </div>

          {/* Card 4: Algorithmen */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow group cursor-pointer" onClick={() => startExercise('algo')}>
            <div className="p-8">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-orange-600 transition-colors">
                <BookOpen className="w-6 h-6 text-orange-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Algorithmen & Pseudocode</h3>
              <p className="text-gray-600 mb-6 h-12">
                Arrays, Verkettete Listen, Schleifen und Kontrollstrukturen.
              </p>
              <button className="w-full py-3 bg-gray-50 hover:bg-gray-100 text-gray-800 font-semibold rounded-xl border border-gray-200 transition-colors flex items-center justify-center space-x-2">
                <Play className="w-4 h-4" />
                <span>Aufgaben starten</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;

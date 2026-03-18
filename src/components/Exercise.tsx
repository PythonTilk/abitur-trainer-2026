import React, { useState, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ArrowLeft, CheckCircle, Send, Loader2, Upload, Image as ImageIcon, X } from 'lucide-react';
import { evaluateAnswer } from '../lib/gemini';
import type { Question } from '../data/questions';

interface ExerciseProps {
  questions: Question[];
  onBack: () => void;
  apiKey: string;
}

export function Exercise({ questions, onBack, apiKey }: ExerciseProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;

  const handleEvaluate = async () => {
    if ((!answer.trim() && !imageFile) || !apiKey) return;

    setIsEvaluating(true);
    try {
      const result = await evaluateAnswer(
        apiKey,
        currentQuestion.context,
        currentQuestion.question,
        answer,
        imageFile
      );
      setFeedback(result);
    } catch (error) {
      console.error(error);
      setFeedback("Fehler bei der Auswertung. Bitte überprüfe deinen API-Key in den Einstellungen oder versuche ein kleineres Bild.");
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleNext = () => {
    if (!isLastQuestion) {
      setCurrentIndex(prev => prev + 1);
      setAnswer('');
      setImageFile(null);
      setPreviewUrl(null);
      setFeedback(null);
    } else {
      onBack();
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type.startsWith('image/')) {
        setImageFile(file);
        const url = URL.createObjectURL(file);
        setPreviewUrl(url);
      } else {
        alert('Bitte lade nur Bilddateien hoch.');
      }
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <button 
        onClick={onBack}
        className="flex items-center text-gray-500 hover:text-indigo-600 mb-8 transition-colors"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Zurück zur Übersicht
      </button>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mb-6">
        <div className="bg-indigo-50 border-b border-indigo-100 px-6 py-4 flex justify-between items-center">
          <span className="text-sm font-semibold text-indigo-800 uppercase tracking-wider">
            Aufgabe {currentIndex + 1} von {questions.length}
          </span>
          <span className="text-xs bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full font-medium">
            {currentQuestion.topic.toUpperCase()}
          </span>
        </div>

        <div className="p-8">
          <div className="prose max-w-none mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Kontext:</h3>
            <p className="text-gray-600 mb-6 bg-gray-50 p-4 rounded-lg border border-gray-100">
              {currentQuestion.context}
            </p>
            
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              Aufgabe:
              {currentQuestion.type === 'diagram' && (
                <span className="text-sm font-normal bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full flex items-center">
                  <ImageIcon className="w-4 h-4 mr-1" />
                  Diagramm-Upload erwartet
                </span>
              )}
            </h3>
            <p className="text-gray-800 text-lg mb-8 leading-relaxed">
              {currentQuestion.question}
            </p>
          </div>

          <div className="mb-6 space-y-4">
            <label className="block text-sm font-semibold text-gray-700">
              Deine Antwort:
            </label>
            
            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              disabled={isEvaluating || feedback !== null}
              placeholder={currentQuestion.type === 'diagram' ? "Zusätzliche Notizen zum Diagramm (optional)..." : "Schreibe hier deine Lösung..."}
              className="w-full h-32 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 disabled:bg-gray-50 outline-none resize-y font-mono text-sm"
              spellCheck="false"
            />

            {!feedback && (
              <div className="mt-4">
                <input 
                  type="file" 
                  accept="image/*" 
                  className="hidden" 
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  disabled={isEvaluating}
                />
                
                {!previewUrl ? (
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isEvaluating}
                    className="flex items-center justify-center w-full py-4 border-2 border-dashed border-gray-300 rounded-xl text-gray-600 hover:bg-gray-50 hover:border-indigo-400 hover:text-indigo-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Upload className="w-5 h-5 mr-2" />
                    <span>Lösung zeichnen & Screenshot hochladen</span>
                  </button>
                ) : (
                  <div className="relative inline-block mt-2">
                    <div className="border border-gray-200 rounded-xl p-2 bg-gray-50">
                      <img 
                        src={previewUrl} 
                        alt="Dein Lösungsansatz" 
                        className="max-h-64 object-contain rounded-lg"
                      />
                    </div>
                    <button
                      onClick={removeImage}
                      disabled={isEvaluating}
                      className="absolute -top-3 -right-3 p-1.5 bg-red-100 text-red-600 rounded-full hover:bg-red-200 transition-colors shadow-sm"
                      title="Bild entfernen"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {!feedback ? (
            <button
              onClick={handleEvaluate}
              disabled={isEvaluating || (!answer.trim() && !imageFile) || !apiKey}
              className="flex items-center justify-center w-full sm:w-auto px-8 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-medium rounded-xl transition-colors ml-auto"
            >
              {isEvaluating ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Wird ausgewertet...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5 mr-2" />
                  Lösung überprüfen
                </>
              )}
            </button>
          ) : (
            <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                <div className="flex items-center mb-4 text-green-800">
                  <CheckCircle className="w-6 h-6 mr-2" />
                  <h3 className="text-lg font-bold">Auswertung</h3>
                </div>
                <div className="prose prose-green max-w-none prose-p:leading-relaxed text-gray-800">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {feedback}
                  </ReactMarkdown>
                </div>
              </div>
              
              <button
                onClick={handleNext}
                className="mt-6 flex items-center justify-center w-full px-8 py-4 bg-gray-900 hover:bg-black text-white font-medium rounded-xl transition-colors"
              >
                {isLastQuestion ? 'Übung abschließen' : 'Nächste Aufgabe'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
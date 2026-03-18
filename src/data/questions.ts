export interface Question {
  id: string;
  topic: 'oop' | 'db' | 'ki' | 'algo';
  context: string;
  question: string;
  type: 'text' | 'code' | 'diagram';
}

export const questions: Question[] = [
  // OOP & UML
  {
    id: 'oop-1',
    topic: 'oop',
    context: 'In dem Spiel „Alien Invasion“ kann das Raumschiff sich mit Geschossen wehren, um Aliens abzuschießen. Wird ein Alien getroffen, erhöht sich der Score um 20 Punkte. Beim Spielstart wählt der Spieler die Anzahl der Aliens (z.B. 15, 10 oder 5), wovon die vertikale Geschwindigkeit der Aliens abhängt.',
    question: 'In einem Sequenzdiagramm zum Start des Spiels (Botschaft neuesSpiel(anzAliens)) werden die Aliens positioniert und ihre Geschwindigkeit abhängig von der Anzahl angepasst. Erklären Sie oder zeichnen Sie, welche Operationen (inkl. Signatur und Rückgabetyp) aufgrund dieses Ablaufs im Klassendiagramm der Steuerung oder anderer Klassen ergänzt werden müssen. Lade dazu gerne einen Screenshot deines Entwurfs hoch.',
    type: 'diagram'
  },
  {
    id: 'oop-2',
    topic: 'oop',
    context: 'In dem Spiel „Alien Invasion“ kann das Raumschiff sich mit Geschossen wehren, um Aliens abzuschießen.',
    question: 'Die Operation deaktivierenRG() der Klasse Schuss entfernt ein Schuss-Objekt aus dem Array dasRGeschoss und verschiebt alle folgenden Schuss-Objekte um einen Index nach vorne. Beschreiben Sie logisch, wie diese Verschiebung im Array programmiert werden muss.',
    type: 'text'
  },
  {
    id: 'oop-3',
    topic: 'oop',
    context: 'In dem Spiel „Alien Invasion“ kann das Raumschiff sich mit Geschossen wehren, um Aliens abzuschießen.',
    question: 'Die Operation erhoehenPunkte(pPunkte:GZ):GZ der Klasse Score erhöht den aktuellen Punktestand um den übergebenen Wert und gibt den neuen Punktestand zurück. Setzen Sie diese Operation in Pseudocode um.',
    type: 'code'
  },
  {
    id: 'oop-4',
    topic: 'oop',
    context: 'Gegeben ist ein System für einen Verein mit einer Oberklasse Person und den Unterklassen Spieler, Trainer und Mitarbeiter. Alle implementieren die Methode vorstellen().',
    question: 'Definieren Sie den Begriff Polymorphie anhand dieses Beispiels. Was passiert, wenn in einer Schleife dasMitglied[i].vorstellen() für unterschiedliche Mitgliedertypen aufgerufen wird?',
    type: 'text'
  },
  
  // Datenbanken
  {
    id: 'db-1',
    topic: 'db',
    context: 'Die Agentur "Rent-IT" vermietet Ferienhäuser von Privatpersonen (Vermietern) an Mieter. Manche Vermieter haben mehrere Objekte, aber ein Objekt gehört nur einem Vermieter. Mieter können immer wieder Objekte mieten. Zudem bietet Rent-IT eine Endreinigung durch verschiedene Reinigungskräfte an.',
    question: 'Stellen Sie die Zusammenhänge zwischen Vermieter, Mieter und Objekten (inklusive der zeitlichen Verfügbarkeit) in einem Entity-Relationship-Modell (3. NF) dar. Lösen Sie M:N-Beziehungen auf. Du kannst das ERM zeichnen und als Bild hochladen oder in Textform beschreiben.',
    type: 'diagram'
  },
  {
    id: 'db-2',
    topic: 'db',
    context: 'Die Agentur "Rent-IT" vermietet Ferienhäuser von Privatpersonen (Vermietern) an Mieter. Es gibt die Tabellen Haus, Preisgruppe.',
    question: 'Erstellen Sie eine SQL-Abfrage, die eine Tabelle der Häuser mit den zugehörigen Preisen (aus der Entität Preisgruppe) ausgibt. Sortieren Sie alphabetisch nach der Hausbezeichnung.',
    type: 'code'
  },
  {
    id: 'db-3',
    topic: 'db',
    context: 'Die Agentur "Rent-IT" bietet eine Endreinigung durch verschiedene Reinigungskräfte an. Die Geschäftsführung möchte eine Aufstellung.',
    question: 'Die Geschäftsführung möchte eine Aufstellung, die für jede Reinigungskraft die Anzahl der durchgeführten Reinigungen ausgibt, jedoch nur für Reinigungskräfte, die mehr als 10 Reinigungen durchgeführt haben. Erstellen Sie die SQL-Abfrage.',
    type: 'code'
  },
  
  // Künstliche Intelligenz
  {
    id: 'ki-1',
    topic: 'ki',
    context: 'Für das k-Means-Clustering müssen fortlaufend die Zentren der Cluster neu berechnet werden, um die Ähnlichkeit von Datenpunkten zu bewerten.',
    question: 'Entwickeln Sie die Operation berechneZentrum(haQuoten: Liste<GZ>, fehltage: Liste<GZ>): Liste<FKZ> in Pseudocode. Diese Funktion soll den Durchschnitt der HA-Quoten und der Fehltage berechnen und als neue Koordinaten für das Zentrum zurückgeben.',
    type: 'code'
  },
  {
    id: 'ki-2',
    topic: 'ki',
    context: 'Bei Klassifikationsproblemen mit mehr als zwei Klassen wird am Ende eines Neuronalen Netzes oft die Softmax-Funktion verwendet.',
    question: 'Entwickeln Sie in Pseudocode die Operation softmaxAlle(zs: Liste<FKZ>): Liste<FKZ>. Diese muss zunächst alle Werte der Liste zs potenzieren (z.B. mit exp(z)), diese aufsummieren und dann jedes potenzierte Zwischenergebnis durch die Gesamtsumme teilen.',
    type: 'code'
  },
  {
    id: 'ki-3',
    topic: 'ki',
    context: 'Ein Spielbaum für TicTacToe erfordert die Analyse vieler Konfigurationen. Der Min-Max-Algorithmus evaluiert die Spielzüge für einen maximierenden Spieler (Δ) und einen minimierenden Spieler (∇).',
    question: 'Erklären Sie, warum bei einfachen Min-Max-Algorithmen eine Zeit- oder Tiefenbegrenzung notwendig ist (Hinweis: TicTacToe hat ca. 5.500 Konfigurationen, VierGewinnt ca. 71 Billionen).',
    type: 'text'
  },
  {
    id: 'ki-4',
    topic: 'ki',
    context: 'Ein Spielbaum für TicTacToe erfordert die Analyse vieler Konfigurationen. Der Min-Max-Algorithmus evaluiert die Spielzüge.',
    question: 'Wie funktioniert die Optimierung durch Alpha-Beta-Pruning? Erklären Sie den Initialisierungswert (α=−999, β=999) und wann genau Knoten "gepruned" (abgeschnitten) werden. Optional kannst du einen Spielbaum zeichnen und hochladen.',
    type: 'diagram'
  },
  
  // Algorithmen
  {
    id: 'algo-1',
    topic: 'algo',
    context: 'Eine App verwaltet die Kurswahlen und Leistungen von Schülern. Das Abitur gilt nach der 100-Punkte-Regel nur als bestanden, wenn in den fünf Prüfungsfächern (die vierfach gewertet werden) insgesamt mindestens 100 Punkte erreicht werden. Yvonne Leiser hat in IT (12), Mathe (7), Deutsch (3), Chemie (6) und Religion (2) Punkte erzielt.',
    question: 'Erläutern Sie mithilfe einer Rechnung, ob Yvonne Leiser nach der 100-Punkte-Regel das Abitur bestanden hat.',
    type: 'text'
  },
  {
    id: 'algo-2',
    topic: 'algo',
    context: 'Eine App verwaltet die Kurswahlen und Leistungen von Schülern.',
    question: 'Entwickeln Sie die Operation +hat100PunkteImAbi():Boolean der Klasse Schueler in Pseudocode. Die Operation liefert true zurück, wenn die Regel erfüllt ist, sonst false. Beachten Sie, dass nur Prüfungsfächer berücksichtigt werden dürfen.',
    type: 'code'
  },
  {
    id: 'algo-3',
    topic: 'algo',
    context: 'In einem Wortgitterrätsel werden zufällige Wörter in einem Raster versteckt. Der Generator erstellt die Liste der versteckten Wörter.',
    question: 'Entwickeln Sie den Algorithmus für die Operation erzeugeWoerter(pAnzahl: GZ): Text[] der Klasse Generator in Pseudocode. Die Operation soll ein Array der Länge pAnzahl zurückgeben, wobei jedes Wort zufällig generiert wird und kein Wort doppelt vorkommen darf.',
    type: 'code'
  }
];
import { useEffect, useState } from "react";
import SingleCard from "./components/SingleCard";
import Avengers from "/images/Avengers-logo.webp";

const cardImages = [
  { src: "/images/Black_Panther.png", matched: false },
  { src: "/images/Cap-Shield.png", matched: false },
  { src: "/images/Hulk.png", matched: false },
  { src: "/images/Iron-Man-2.png", matched: false },
  { src: "/images/Spidey.png", matched: false },
  { src: "/images/Thor-Hammer.png", matched: false },
];

const App = () => {
  const [cards, setCards] = useState([]);
  const [turns, setTurns] = useState(0);
  const [choices, setChoices] = useState([]);
  const [disabled, setDisabled] = useState(false);

  // Shuffle and start a new game
  const shuffleCards = () => {
    const shuffledCards = [...cardImages, ...cardImages].sort(() => Math.random() - 0.5).map((card) => ({ ...card, id: crypto.randomUUID() }));

    setCards(shuffledCards);
    setTurns(0);
    setChoices([]);
    setDisabled(false);
  };

  // Handle card selection
  const handleChoice = (card) => {
    if (!disabled && !choices.includes(card)) {
      setChoices((prev) => [...prev, card]);
    }
  };

  // Compare selected cards
  useEffect(() => {
    if (choices.length === 2) {
      setDisabled(true);
      const [first, second] = choices;

      if (first.src === second.src) {
        setCards((prevCards) => prevCards.map((card) => (card.src === first.src ? { ...card, matched: true } : card)));
        resetTurn();
      } else {
        setTimeout(() => resetTurn(), 1000);
      }
    }
  }, [choices]);

  // Reset turn
  const resetTurn = () => {
    setChoices([]);
    setTurns((prev) => prev + 1);
    setDisabled(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 py-8">
      <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 text-center">Match The Mighty</h1>
      <div className="w-[325px] h-[auto]">
        <img src={Avengers} alt="Avengers MCU logo." />
      </div>

      <button onClick={shuffleCards} className="mb-4 px-4 py-2 sm:px-6 sm:py-3 bg-blue-600 text-white font-bold rounded hover:bg-[#14027a] transition">
        New Game
      </button>

      <p className="mb-4 text-base sm:text-lg md:text-xl">
        Turns: <span className="font-bold">{turns}</span>
      </p>

      <div className="w-full max-w-6xl grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 justify-items-center">
        {cards.map((card) => (
          <SingleCard key={card.id} card={card} handleChoice={handleChoice} flipped={choices.includes(card) || card.matched} disabled={disabled} />
        ))}
      </div>
    </div>
  );
};

export default App;

const SingleCard = ({ card, handleChoice, flipped, disabled }) => {
  const handleClick = () => {
    if (!disabled && !flipped) {
      handleChoice(card);
    }
  };

  const altText = `Card showing ${card.src.split("/").pop().replace("-", " ").replace(".png", "")}`;

  return (
    <div className="w-36 h-48 cursor-pointer" onClick={handleClick} style={{ perspective: 1000 }}>
      <div
        className="relative w-full h-full transition-transform duration-500"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Back (Avengers) — shown first */}
        <img
          src="/images/Avengers-A.png"
          alt="Card back"
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            borderRadius: "0.5rem",
            backfaceVisibility: "hidden",
          }}
        />
        {/* Front (hero) — revealed when flipped */}
        <img
          src={card.src}
          alt={altText}
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            borderRadius: "0.5rem",
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        />
      </div>
    </div>
  );
};

export default SingleCard;

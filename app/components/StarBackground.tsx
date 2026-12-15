
export default function StarBackground() {
  return (
    <div className="stars" aria-hidden="true">
      {Array.from({ length: 45 }, (_, i) => (
        <span
          key={i}
          className="star"
          style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 53) % 100}%`,
            animationDelay: `${(i % 5) * 0.6}s`,
          }}
        >
          ✦
        </span>
      ))}
    </div>
  );
}

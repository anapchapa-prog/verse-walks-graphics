export default function KenBurns({ src, alt, eager = false, sceneIndex = 0, className = "" }) {
  const shift = sceneIndex % 4;
  return (
    <div className={`kenburns kenburns-shift-${shift} ${className}`}>
      <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" />
    </div>
  );
}

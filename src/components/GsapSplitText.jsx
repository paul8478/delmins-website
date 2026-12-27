export default function GsapSplitText({
  text,
  type = 'words',
  className = '',
  itemClassName = 'gsap-split-item',
}) {
  if (type === 'chars') {
    const words = text.split(' ')
    return (
      <span className={`gsap-split-root ${className}`} aria-label={text}>
        {words.map((word, wIdx) => (
          <span
            className="gsap-split-word"
            aria-hidden="true"
            key={`${word}-${wIdx}`}
          >
            {Array.from(word).map((char, cIdx) => (
              <span className="gsap-split-mask" key={`${char}-${cIdx}`}>
                <span className={`gsap-split-char ${itemClassName}`}>{char}</span>
              </span>
            ))}
            {wIdx < words.length - 1 ? ' ' : null}
          </span>
        ))}
      </span>
    )
  }

  const words = text.split(' ')
  return (
    <span className={`gsap-split-root ${className}`} aria-label={text}>
      {words.map((word, idx) => (
        <span className="gsap-split-mask gsap-split-word-mask" aria-hidden="true" key={`${word}-${idx}`}>
          <span className={`gsap-split-word-inner ${itemClassName}`}>{word}</span>
          {idx < words.length - 1 ? '\u00A0' : null}
        </span>
      ))}
    </span>
  )
}

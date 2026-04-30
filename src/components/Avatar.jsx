export default function Avatar({ size = 96 }) {
  return (
    <div
      className="avatar-wrapper flex-shrink-0 group"
      style={{ width: size, height: size, perspective: '600px' }}
    >
      {/* Flip card inner */}
      <div
        style={{
          width: '100%',
          height: '100%',
          position: 'relative',
          transformStyle: 'preserve-3d',
          transition: 'transform 0.5s ease',
        }}
        className="flip-inner"
      >
        {/* Front — pixel art */}
        <div style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}>
          <img
            src="/avatar-pixel.svg"
            alt="Jiraporn pixel avatar"
            width={size}
            height={size}
            className="rounded-xl"
            style={{ imageRendering: 'pixelated' }}
          />
        </div>

        {/* Back — real photo */}
        <div style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
          <img
            src="/avatar.jpeg"
            alt="Jiraporn Johansson"
            className="rounded-xl object-cover object-top w-full h-full"
            style={{ width: size, height: size }}
          />
        </div>
      </div>
    </div>
  )
}

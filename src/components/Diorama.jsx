import { PrintedFields } from './PrintedFields.jsx'
import { ClarifyLine } from './ClarifyText.jsx'
import { atlasStyle, artworkMask } from '../lib/atlas.js'

function AnimatedBlock({ text, anim, delay, seed, className }) {
  if (!text) return null
  const lines = String(text).split('\n')
  return (
    <div
      className={className}
      data-anim={anim.type}
      data-anim-dur={String(anim.dur)}
      data-anim-intensity={String(anim.intensity)}
      style={{ '--anim-dur': `${anim.dur}ms`, '--anim-intensity': anim.intensity, '--anim-delay': `${delay}ms` }}
    >
      {lines.map((line, i) => (
        <ClarifyLine key={i} text={line} anim={anim} delay={delay + i * 75} seed={`${seed}-${i}`} />
      ))}
    </div>
  )
}

function Heading({ config, content, textAnim }) {
  return (
    <div
      className="invitation-heading"
      style={{
        '--eyebrow-ink': config.eyebrowInk,
        '--title-ink': config.titleInk,
        '--tagline-ink': config.taglineInk,
        '--honoree-ink': config.honoreeInk,
      }}
    >
      <div className="heading-arch-stage">
        {content.eyebrow ? (
          <AnimatedBlock
            text={content.eyebrow}
            anim={textAnim}
            delay={0}
            seed="heading-eyebrow"
            className="heading-eyebrow"
          />
        ) : null}

        <div
          className="invitation-heading-title"
          role="heading"
          aria-level={1}
          data-anim={textAnim.type}
          data-anim-dur={String(textAnim.dur)}
          data-anim-intensity={String(textAnim.intensity)}
          style={{ '--anim-dur': `${textAnim.dur}ms`, '--anim-intensity': textAnim.intensity, '--anim-delay': '110ms' }}
        >
          {String(content.title).split('\n').map((line, i) => (
            <ClarifyLine key={i} text={line} anim={textAnim} delay={110 + i * 95} seed={`heading-title-${i}`} />
          ))}
        </div>

        <span className="heading-divider" aria-hidden="true">
          <span className="heading-divider-line" />
          <span className="heading-divider-star">✦</span>
          <span className="heading-divider-line" />
        </span>

        {content.tagline ? (
          <AnimatedBlock
            text={content.tagline}
            anim={textAnim}
            delay={230}
            seed="heading-tagline"
            className="heading-tagline"
          />
        ) : null}

        {content.honoree ? (
          <AnimatedBlock
            text={content.honoree}
            anim={textAnim}
            delay={340}
            seed="heading-honoree"
            className="heading-honoree"
          />
        ) : null}
      </div>
    </div>
  )
}

function Nameplate({ config, content, textAnim }) {
  return (
    <div className="nameplate" style={{ '--plate-width': `${config.width}px`, height: `${config.height}px` }}>
      <span className="nameplate-art" style={atlasStyle(config.art, config.crop)} />
      <PrintedFields fields={config.fields} content={content} width={config.width} textAnim={textAnim} />
    </div>
  )
}

function ArtworkLayer({ layer }) {
  const style = {
    '--art-width': `${layer.width}px`,
    '--art-height': `${layer.height}px`,
    '--art-depth': `${layer.depth}px`,
    '--art-x': `${layer.x}px`,
    '--art-mirror': layer.mirrored ? -1 : 1,
  }

  return (
    <>
      <span className="artwork-cast-shadow" style={style}>
        <span style={artworkMask(layer.src, layer.crop)} />
      </span>
      <span className="artwork-shadow" style={style} />
      <div className="diorama-layer" style={style}>
        <div className="paper-hinge">
          <div className={`artwork${layer.mirrored ? ' artwork--mirrored' : ''}`}>
            <span className="artwork-back" aria-hidden="true">
              <span className="artwork-back-print" style={artworkMask(layer.src, layer.crop)} />
            </span>
            <div className="artwork-front">
              <span
                className={`artwork-sprite${layer.sway ? ' artwork-sway' : ''}${layer.glow ? ' artwork-glow' : ''}`}
                style={{
                  ...atlasStyle(layer.src, layer.crop),
                  '--ornament-angle': layer.sway ? `${layer.sway}deg` : undefined,
                  '--ornament-delay': layer.mirrored ? '-1.7s' : '0s',
                }}
              />
              {layer.candleGlow ? (
                <span
                  className="lantern-candle-glow"
                  aria-hidden="true"
                  style={{ '--glow-delay': layer.mirrored ? '-1.35s' : '0s' }}
                >
                  <span className="lantern-glow-halo" />
                  <span className="lantern-glow-flame" />
                </span>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export function Diorama({ design, content, open, backRef, floorRef }) {
  return (
    <div className="scene-camera" aria-hidden={!open}>
      <article className="scene-world" aria-label={content.envelope.initials}>
        <div className="scene-back" ref={backRef}>
          <div className="scene-background" style={atlasStyle(design.backdrop.art, design.backdrop.crop)} />
          <Heading config={design.backdrop} content={content.heading} textAnim={design.textAnim} />
        </div>
        <div className="scene-floor" ref={floorRef}>
          <div className="floor-art" style={atlasStyle(design.floor.art, design.floor.crop)} />
          <Nameplate config={design.nameplate} content={content.nameplate} textAnim={design.textAnim} />
        </div>
        {design.layers.map((layer) => (
          <ArtworkLayer key={`${layer.id}-${layer.x}`} layer={layer} />
        ))}
      </article>
    </div>
  )
}

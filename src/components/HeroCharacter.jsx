import { useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { composeLayers, LEVEL_STAGES, PALETTE } from "../data/character.js";
import { PixelSprite } from "./PixelSprite.jsx";

const PARTY_COLORS = ["#d4af37", "#4cc9f0", "#2ecc71", "#9b5de5", "#e63946"];

function buildParticles(seedKey) {
  return Array.from({ length: 12 }, (_, i) => ({
    id: `${seedKey}-${i}`,
    left: 10 + ((i * 19) % 80),
    delay: (i % 4) * 0.12,
    size: 4 + (i % 3) * 2,
    color: PARTY_COLORS[i % PARTY_COLORS.length],
  }));
}

export function HeroCharacter({ level, levelUpEvent }) {
  const stage = LEVEL_STAGES[level] ?? LEVEL_STAGES[1];
  const rows = useMemo(() => composeLayers(stage.layers), [stage]);
  const palette = useMemo(
    () => ({ ...PALETTE, ...(stage.hoodie ?? {}) }),
    [stage],
  );

  const particles = useMemo(
    () => (levelUpEvent ? buildParticles(levelUpEvent.key) : []),
    [levelUpEvent],
  );

  const auraClass = stage.aura ? ` character-aura-${stage.aura}` : "";

  return (
    <div className={`character-stage${auraClass}`}>
      <motion.div
        className="character-bounce"
        animate={
          levelUpEvent
            ? { y: [0, -14, 0, -8, 0], scale: [1, 1.05, 1, 1.02, 1] }
            : { y: 0, scale: 1 }
        }
        transition={{ duration: 1.0, ease: "easeOut" }}
      >
        <motion.div
          key={level}
          className="character-sprite-box"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 16 }}
        >
          <motion.div
            className="character-bob"
            animate={{ y: [0, -3, 0] }}
            transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut" }}
          >
            <PixelSprite
              rows={rows}
              palette={palette}
              className="character-sprite"
              label={`Avatar do pesquisador no nível ${level}`}
            />
          </motion.div>
        </motion.div>
      </motion.div>

      <p className="character-quote">{stage.quote}</p>

      <AnimatePresence>
        {levelUpEvent && (
          <div key={levelUpEvent.key} className="character-celebration" aria-hidden="true">
            {particles.map((particle) => (
              <motion.span
                key={particle.id}
                className="character-particle"
                style={{
                  left: `${particle.left}%`,
                  width: particle.size,
                  height: particle.size,
                  background: particle.color,
                }}
                initial={{ opacity: 0, y: 0, scale: 0.4 }}
                animate={{ opacity: [0, 1, 1, 0], y: -110, scale: [0.4, 1, 1, 0.5] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.8, delay: particle.delay, ease: "easeOut" }}
              />
            ))}
            <motion.span
              className="character-levelup"
              initial={{ opacity: 0, scale: 0.5, y: 8 }}
              animate={{ opacity: [0, 1, 1, 0], scale: [0.5, 1.15, 1, 0.95], y: [8, 0, 0, -6] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2.4 }}
            >
              ★ Nível {levelUpEvent.level}! ★
            </motion.span>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

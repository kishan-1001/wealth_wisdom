import React from 'react';

/**
 * Premium Progress Stepper — with silent step locking.
 *
 * Props:
 *  - currentStep   : number 1–5   (which step is active)
 *  - completedSteps: Set<number>  (steps that have been submitted)
 *  - onChangeStep  : fn(step)     (callback — silently ignored for locked steps)
 */
export default function Stepper({ currentStep, completedSteps = new Set(), onChangeStep }) {
  const steps = [1, 2, 3, 4, 5];

  const isCompleted = (s) => completedSteps.has(s);
  const isActive    = (s) => s === currentStep;
  const isLocked    = (s) => s !== currentStep && !completedSteps.has(s);

  const handleClick = (s) => {
    // Silently do nothing if the step is locked
    if (isLocked(s)) return;
    onChangeStep && onChangeStep(s);
  };

  return (
    <div
      className="relative flex items-center justify-between w-full max-w-[280px] sm:max-w-[340px] mx-auto select-none"
      style={{ paddingTop: '4px', paddingBottom: '4px' }}
    >

      {/* ─────────────────────────────────────────────────────────────
          Connecting line segments — orange for completed, beige for rest
          ─────────────────────────────────────────────────────────── */}
      {steps.slice(0, -1).map((s, i) => {
        const segmentCompleted = isCompleted(s);
        return (
          <div
            key={`seg-${i}`}
            className="absolute z-0"
            style={{
              // Each of 5 flex-1 containers is 20% wide; circle centres are at 10%, 30%, 50%, 70%, 90%.
              // Segment i: starts at right-edge of circle i (centre + 18px),
              //            ends   at left-edge  of circle i+1 (centre − 18px from left = measured from right).
              left:  `calc(${i * 20 + 10}% + 18px)`,
              right: `calc(${90 - (i + 1) * 20}% + 18px)`,
              height:     '2px',
              borderRadius: '999px',
              background: segmentCompleted ? '#ED8B36' : '#DDD9D0',
              transition: 'background 0.4s ease',
              boxShadow:  segmentCompleted
                ? '0 0 6px rgba(237,139,54,0.45), 0 2px 8px rgba(237,139,54,0.25)'
                : '0 3px 6px rgba(0,0,0,0.08)',
            }}
          />
        );
      })}

      {/* ─────────────────────────────────────────────────────────────
          Step circles — numbers only, no icons
          ─────────────────────────────────────────────────────────── */}
      {steps.map((s) => {
        const active    = isActive(s);
        const completed = isCompleted(s);
        const locked    = isLocked(s);

        let bg, color, shadow, border;

        if (active) {
          bg     = '#ED8B36';
          color  = '#ffffff';
          shadow = [
            '0 2px 4px  rgba(237,139,54,0.20)',
            '0 8px 18px rgba(237,139,54,0.40)',
            '0 16px 32px rgba(237,139,54,0.20)',
          ].join(', ');
          border = 'none';
        } else if (completed) {
          bg     = '#F0EDE7';
          color  = '#A8A29E';
          shadow = 'none';
          border = '1px solid rgba(213,208,199,0.5)';
        } else {
          // future / not yet reached
          bg     = '#F0EDE7';
          color  = '#B5B1AA';
          shadow = [
            '0 2px 4px  rgba(0,0,0,0.06)',
            '0 5px 12px rgba(0,0,0,0.07)',
          ].join(', ');
          border = '1px solid rgba(213,208,199,0.3)';
        }

        return (
          <div key={s} className="flex-1 flex items-center justify-center relative z-10">
            <button
              onClick={() => handleClick(s)}
              style={{
                width:          '36px',
                height:         '36px',
                borderRadius:   '50%',
                display:        'flex',
                alignItems:     'center',
                justifyContent: 'center',
                cursor:         locked ? 'default' : 'pointer',
                transition:     'all 0.3s ease',
                outline:        'none',
                background:     bg,
                color,
                boxShadow:      shadow,
                border,
                transform:      active ? 'scale(1.08)' : 'scale(1)',
                fontFamily:     'Montserrat, sans-serif',
                fontSize:       '12px',
                fontWeight:     '700',
              }}
            >
              {s}
            </button>
          </div>
        );
      })}
    </div>
  );
}

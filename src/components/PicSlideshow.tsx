import * as React from 'react';
import { useState, useEffect } from 'react';

const IDLE_BORDER = 'rgba(255,255,255,0.2)';
const GLOW_BORDER = '#90CAF9';

export default function PicSlideshow({ images, width, height, captions, scaleOnHover, tiltOnHover, glowOnHover, speed }) {
  const [activeStep, setActiveStep] = useState(0);
  const [pause, setPause] = useState(false);
  const [borderColor, setBorderColor] = useState(IDLE_BORDER);
  const [degree, setDegree] = useState(0);
  const maxSteps = images.length;

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!pause) {
        setActiveStep(prev => (prev === maxSteps - 1 ? 0 : prev + 1));
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [activeStep, pause, maxSteps, speed]);

  // When every image declares its true aspect ratio (width / height), size the
  // visible bordered box to hug the active image exactly (no letterboxing),
  // while reserving space equal to the tallest image so the card's overall
  // height never changes as the carousel rotates.
  const hasAspect = images.every(image => image.aspect);
  const slideHeights = hasAspect ? images.map(image => width / image.aspect) : null;
  const reservedHeight = hasAspect ? Math.max(...slideHeights) : height;
  const activeHeight = hasAspect ? slideHeights[activeStep] : height;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: width,
        height: reservedHeight ? `${reservedHeight}px` : '100%',
      }}
    >
      <div
        style={{
          position: 'relative',
          boxSizing: 'content-box',
          height: activeHeight ? `${activeHeight}px` : '100%',
          display: 'flex',
          borderRadius: '10px',
          width: width,
          flexDirection: 'column',
          border: '1px solid rgba(255,255,255,0.3)',
          boxShadow: borderColor === GLOW_BORDER ? '0 0 13px #9169c1' : 'none',
          background: 'linear-gradient(rgba(3,51,99,0.2), rgba(2,31,59,0.2))',
          transition: 'border-color 0.23s ease, box-shadow 0.5s ease, transform 0.3s ease, height 0.25s ease-in-out',
          overflow: 'hidden',
          transform: pause ? `scale(${scaleOnHover}) rotate(${degree}deg)` : 'none',
        }}
        onMouseEnter={() => {
          if (glowOnHover) setBorderColor(GLOW_BORDER);
          if (tiltOnHover) setDegree(Math.random() * 7 - 3.5);
          setPause(true);
        }}
        onMouseLeave={() => {
          setBorderColor(IDLE_BORDER);
          setDegree(0);
          setPause(false);
        }}
      >
        <div
          style={{
            display: 'flex',
            height: '100%',
            width: `${images.length * 100}%`,
            transform: `translateX(-${activeStep * (100 / images.length)}%)`,
            transition: 'transform 0.25s ease-in-out',
          }}
        >
          {images.map((image, index) => (
            <img
              key={index}
              src={image.imgPath}
              alt={image.label}
              style={{
                width: `${100 / images.length}%`,
                height: '100%',
                objectFit: 'contain',
                objectPosition: 'center',
                borderRadius: '10px',
              }}
            />
          ))}
        </div>

        {/* Captions */}
        {captions[activeStep] && (
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: '100%',
              boxSizing: 'border-box',
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              color: 'rgba(255,255,255,0.8)',
              textAlign: 'center',
              padding: '8px',
              borderBottomLeftRadius: '10px',
              borderBottomRightRadius: '10px',
              fontSize: '0.7rem',
              opacity: pause ? 1 : 0,
              transition: 'opacity 0.25s cubic-bezier(.4,0,.2,1)',
            }}
          >
            {captions[activeStep]}
          </div>
        )}
      </div>
    </div>
  );
}

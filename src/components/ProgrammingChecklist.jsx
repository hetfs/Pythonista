import React, { useState, useEffect, useRef } from 'react';
import Confetti from 'react-confetti';
import { useWindowSize } from 'react-use';

const STORAGE_KEY = 'programming-checklist';

const ITEMS = [
  'Computers are literal; instructions must be precise',
  'Programs use sequences, conditionals, loops, and repetitions',
  'Understand syntax, logic, algorithms, and debugging',
  'Programming languages translate human logic to machine code',
  'Break problems into smaller steps',
  'Testing and debugging are essential',
  'Build websites, apps, games, AI, and embedded software',
  'Empowers you to automate, create, and solve problems',
];

const createEmptyChecklist = () => Array(ITEMS.length).fill(false);

function loadChecklist() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);

    if (saved === null) {
      return createEmptyChecklist();
    }

    const parsed = JSON.parse(saved);

    if (
      !Array.isArray(parsed) ||
      parsed.length !== ITEMS.length ||
      !parsed.every((item) => typeof item === 'boolean')
    ) {
      return createEmptyChecklist();
    }

    return parsed;
  } catch (error) {
    console.warn('Unable to load programming checklist:', error);
    return createEmptyChecklist();
  }
}

export default function ProgrammingChecklist() {
  const { width, height } = useWindowSize();
  const audioRef = useRef(null);

  const [checked, setChecked] = useState(createEmptyChecklist);
  const [isLoaded, setIsLoaded] = useState(false);
  const [celebrated, setCelebrated] = useState(false);

  // Load saved progress after the component mounts in the browser.
  useEffect(() => {
    setChecked(loadChecklist());
    setIsLoaded(true);
  }, []);

  // Persist progress only after the initial load is complete.
  useEffect(() => {
    if (!isLoaded) return;

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
    } catch (error) {
      console.warn('Unable to save programming checklist:', error);
    }
  }, [checked, isLoaded]);

  const toggleItem = (index) => {
    setChecked((previous) =>
      previous.map((value, itemIndex) =>
        itemIndex === index ? !value : value
      )
    );
  };

  const resetChecklist = () => {
    setChecked(createEmptyChecklist());
    setCelebrated(false);
  };

  const progressPercent = Math.round(
    (checked.filter(Boolean).length / ITEMS.length) * 100
  );

  const getProgressColor = () => {
    if (progressPercent < 50) return '#e74c3c';
    if (progressPercent < 80) return '#f1c40f';
    return '#2ecc71';
  };

  const allComplete = progressPercent === 100;

  // Celebrate once when the checklist becomes complete.
  useEffect(() => {
    if (!allComplete || celebrated) return;

    if (audioRef.current) {
      audioRef.current.play().catch(() => {
        console.warn('Audio playback blocked. Interact with the page first.');
      });
    }

    setCelebrated(true);
  }, [allComplete, celebrated]);

  return (
    <div
      style={{
        position: 'relative',
        padding: '1rem',
        maxWidth: '600px',
        margin: '0 auto',
        fontSize: 'clamp(14px, 2vw, 18px)',
        lineHeight: 1.5,
      }}
    >
      {allComplete && (
        <Confetti width={width} height={height} recycle={false} />
      )}

      {allComplete && (
        <div
          style={{
            position: 'absolute',
            top: '10%',
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: '#ffffffcc',
            padding: '1rem 1.5rem',
            borderRadius: '10px',
            boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
            textAlign: 'center',
            fontSize: 'clamp(16px,3vw,22px)',
            fontWeight: 'bold',
            color: '#2ecc71',
            zIndex: 10,
          }}
        >
          🎉 Congratulations! You completed the checklist! 🎉
        </div>
      )}

      <div style={{ marginBottom: '1rem' }}>
        <strong>Progress:</strong> {progressPercent}%

        <div
          style={{
            height: '12px',
            width: '100%',
            backgroundColor: '#e0e0e0',
            borderRadius: '6px',
            marginTop: '0.3rem',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${progressPercent}%`,
              height: '100%',
              backgroundColor: getProgressColor(),
              borderRadius: '6px',
              transition: 'width 0.3s, background-color 0.3s',
            }}
          />
        </div>
      </div>

      <ul style={{ listStyleType: 'none', paddingLeft: 0 }}>
        {ITEMS.map((item, index) => (
          <li
            key={index}
            style={{
              margin: '0.5rem 0',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
            }}
          >
            <input
              type="checkbox"
              checked={checked[index]}
              onChange={() => toggleItem(index)}
              style={{ marginRight: '0.5rem', flexShrink: 0 }}
            />

            <span
              style={{
                textDecoration: checked[index] ? 'line-through' : 'none',
                wordBreak: 'break-word',
              }}
            >
              {item}
            </span>
          </li>
        ))}
      </ul>

      <button
        onClick={resetChecklist}
        style={{
          marginTop: '1rem',
          padding: '0.6rem 1.2rem',
          fontSize: '1rem',
          backgroundColor: '#007acc',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          width: '100%',
        }}
      >
        Reset Checklist
      </button>

      <audio ref={audioRef} src="/sounds/tada.mp3" preload="auto" />
    </div>
  );
}

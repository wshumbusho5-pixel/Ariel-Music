'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { AudioPitchDetector } from './pitch-detector';
import type { DetectedNote } from '@/types';

export function usePitchDetection() {
  const [isListening, setIsListening] = useState(false);
  const [currentNote, setCurrentNote] = useState<DetectedNote | null>(null);
  const [inputLevel, setInputLevel] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const detectorRef = useRef<AudioPitchDetector | null>(null);
  const levelIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const startListening = useCallback(async () => {
    try {
      setError(null);

      if (!detectorRef.current) {
        detectorRef.current = new AudioPitchDetector();
      }

      await detectorRef.current.initialize((note) => {
        setCurrentNote(note);
      });

      detectorRef.current.startDetection();
      setIsListening(true);

      // Update input level periodically
      levelIntervalRef.current = setInterval(() => {
        if (detectorRef.current) {
          const level = detectorRef.current.getInputLevel();
          setInputLevel(level);
        }
      }, 50); // Update 20 times per second

    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to start audio';
      setError(message);
      console.error('Error starting pitch detection:', err);
    }
  }, []);

  const stopListening = useCallback(() => {
    if (detectorRef.current) {
      detectorRef.current.stopDetection();
      setIsListening(false);
      setCurrentNote(null);
      setInputLevel(0);
    }

    if (levelIntervalRef.current) {
      clearInterval(levelIntervalRef.current);
      levelIntervalRef.current = null;
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (detectorRef.current) {
        detectorRef.current.cleanup();
        detectorRef.current = null;
      }
      if (levelIntervalRef.current) {
        clearInterval(levelIntervalRef.current);
      }
    };
  }, []);

  return {
    isListening,
    currentNote,
    inputLevel,
    error,
    startListening,
    stopListening,
  };
}

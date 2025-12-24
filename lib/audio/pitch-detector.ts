import { PitchDetector } from 'pitchy';
import type { Note, DetectedNote } from '@/types';

// Note frequency map (A4 = 440Hz)
const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export class AudioPitchDetector {
  private audioContext: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private detector: PitchDetector<Float32Array> | null = null;
  private mediaStream: MediaStream | null = null;
  private animationFrameId: number | null = null;
  private buffer: Float32Array | null = null;
  private onNoteDetected: ((note: DetectedNote | null) => void) | null = null;

  async initialize(onNoteCallback: (note: DetectedNote | null) => void): Promise<void> {
    try {
      // Request microphone access
      this.mediaStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: false,
        }
      });

      // Create audio context
      this.audioContext = new AudioContext();
      const source = this.audioContext.createMediaStreamSource(this.mediaStream);

      // Create analyser
      this.analyser = this.audioContext.createAnalyser();
      this.analyser.fftSize = 2048;
      source.connect(this.analyser);

      // Initialize pitch detector
      const bufferSize = this.analyser.fftSize;
      this.buffer = new Float32Array(bufferSize);
      this.detector = PitchDetector.forFloat32Array(bufferSize);
      this.detector.minVolumeDecibels = -30; // Minimum volume threshold

      this.onNoteDetected = onNoteCallback;

      console.log('✅ Audio initialized successfully');
    } catch (error) {
      console.error('❌ Failed to initialize audio:', error);
      throw new Error('Microphone access denied or not available');
    }
  }

  startDetection(): void {
    if (!this.analyser || !this.detector || !this.buffer) {
      throw new Error('Audio not initialized. Call initialize() first.');
    }

    const detect = () => {
      if (!this.analyser || !this.detector || !this.buffer || !this.onNoteDetected) return;

      // Get audio data
      this.analyser.getFloatTimeDomainData(this.buffer);

      // Detect pitch
      const [pitch, clarity] = this.detector.findPitch(this.buffer, this.audioContext!.sampleRate);

      if (pitch && clarity > 0.9) {
        const note = this.frequencyToNote(pitch);
        const detectedNote: DetectedNote = {
          ...note,
          confidence: clarity,
          timestamp: Date.now(),
        };
        this.onNoteDetected(detectedNote);
      } else {
        this.onNoteDetected(null); // No clear note detected
      }

      this.animationFrameId = requestAnimationFrame(detect);
    };

    detect();
  }

  stopDetection(): void {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }

  cleanup(): void {
    this.stopDetection();

    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach(track => track.stop());
      this.mediaStream = null;
    }

    if (this.audioContext) {
      this.audioContext.close();
      this.audioContext = null;
    }

    this.analyser = null;
    this.detector = null;
    this.buffer = null;
    this.onNoteDetected = null;
  }

  // Convert frequency to note name and octave
  private frequencyToNote(frequency: number): Note {
    const noteNum = 12 * (Math.log(frequency / 440) / Math.log(2));
    const noteIndex = Math.round(noteNum) + 69; // MIDI note number for A4
    const octave = Math.floor(noteIndex / 12) - 1;
    const noteName = NOTE_NAMES[noteIndex % 12];

    return {
      name: noteName,
      octave,
      frequency,
    };
  }

  // Check if detected note matches target note
  static matchesNote(detected: DetectedNote, target: Note, semitoneThreshold = 1): boolean {
    const detectedMidi = this.noteToMidi(detected);
    const targetMidi = this.noteToMidi(target);

    return Math.abs(detectedMidi - targetMidi) <= semitoneThreshold;
  }

  private static noteToMidi(note: Note): number {
    const noteIndex = NOTE_NAMES.indexOf(note.name);
    return (note.octave + 1) * 12 + noteIndex;
  }

  // Get audio input level (for visual feedback)
  getInputLevel(): number {
    if (!this.analyser || !this.buffer) return 0;

    this.analyser.getFloatTimeDomainData(this.buffer);

    let sum = 0;
    for (let i = 0; i < this.buffer.length; i++) {
      sum += this.buffer[i] * this.buffer[i];
    }

    const rms = Math.sqrt(sum / this.buffer.length);
    return Math.min(rms * 10, 1); // Normalize to 0-1
  }
}

// Utility: Convert note name to frequency
export function noteToFrequency(note: Note): number {
  const noteIndex = NOTE_NAMES.indexOf(note.name);
  const midiNote = (note.octave + 1) * 12 + noteIndex;
  return 440 * Math.pow(2, (midiNote - 69) / 12);
}

// Utility: Check if note is correct
export function checkNoteAccuracy(detected: DetectedNote, target: Note): {
  correct: boolean;
  centsOff: number;
} {
  const detectedFreq = detected.frequency;
  const targetFreq = noteToFrequency(target);

  const centsOff = 1200 * Math.log2(detectedFreq / targetFreq);
  const correct = Math.abs(centsOff) < 50; // Within 50 cents (half semitone)

  return { correct, centsOff: Math.round(centsOff) };
}

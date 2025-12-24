'use client';

import { usePitchDetection } from '@/lib/audio/use-pitch-detection';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Mic, MicOff } from 'lucide-react';

export function PitchDetectorDemo() {
  const {
    isListening,
    currentNote,
    inputLevel,
    error,
    startListening,
    stopListening
  } = usePitchDetection();

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Pitch Detection Test</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Start/Stop Button */}
        <Button
          onClick={isListening ? stopListening : startListening}
          className="w-full"
          variant={isListening ? "destructive" : "default"}
        >
          {isListening ? (
            <>
              <MicOff className="mr-2 h-4 w-4" />
              Stop Listening
            </>
          ) : (
            <>
              <Mic className="mr-2 h-4 w-4" />
              Start Listening
            </>
          )}
        </Button>

        {/* Error Display */}
        {error && (
          <div className="p-3 bg-red-100 text-red-800 rounded-md text-sm">
            {error}
          </div>
        )}

        {/* Input Level Meter */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Input Level</label>
          <Progress value={inputLevel * 100} className="h-2" />
        </div>

        {/* Detected Note Display */}
        <div className="p-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg text-white text-center">
          {isListening ? (
            currentNote ? (
              <>
                <div className="text-6xl font-bold mb-2">
                  {currentNote.name}
                  <span className="text-3xl">{currentNote.octave}</span>
                </div>
                <div className="text-sm opacity-90">
                  {Math.round(currentNote.frequency)} Hz
                </div>
                <div className="text-xs opacity-75 mt-1">
                  Confidence: {Math.round(currentNote.confidence * 100)}%
                </div>
              </>
            ) : (
              <div className="text-2xl opacity-75">
                Play a note...
              </div>
            )
          ) : (
            <div className="text-2xl opacity-75">
              Click start to begin
            </div>
          )}
        </div>

        {/* Instructions */}
        {isListening && (
          <div className="text-sm text-muted-foreground text-center">
            Play your instrument or sing a note to see real-time detection
          </div>
        )}
      </CardContent>
    </Card>
  );
}

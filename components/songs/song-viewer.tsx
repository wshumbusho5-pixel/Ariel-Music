'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Music2,
  Clock,
  TrendingUp,
  Star,
  Play,
  Lightbulb,
  Award,
  Target
} from 'lucide-react';
import { SongData } from '@/lib/content/song-library';
import { GuitarChordDiagram, GUITAR_CHORDS } from '@/components/instruments/guitar-chord-diagram';

interface SongViewerProps {
  song: SongData;
  onStartPractice?: () => void;
}

export function SongViewer({ song, onStartPractice }: SongViewerProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <Badge variant="secondary" className="bg-white/20 text-white">
                  {song.difficulty}
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white">
                  {song.genre}
                </Badge>
                {song.isFeatured && (
                  <Badge variant="secondary" className="bg-yellow-500 text-white">
                    <Star className="h-3 w-3 mr-1" />
                    Featured
                  </Badge>
                )}
              </div>
              <CardTitle className="text-4xl">{song.title}</CardTitle>
              <CardDescription className="text-white/90 text-xl">
                by {song.artist}
              </CardDescription>
              {song.year && (
                <p className="text-sm text-white/70">Released: {song.year}</p>
              )}
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 text-2xl font-bold">
                <Star className="h-6 w-6 fill-yellow-400 text-yellow-400" />
                <span>{song.popularity.toFixed(1)}</span>
              </div>
              <div className="text-sm opacity-90">Popularity</div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <Music2 className="h-4 w-4" />
              <span>Key: {song.key}</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              <span>{song.bpm} BPM</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{Math.floor(song.duration / 60)}:{String(song.duration % 60).padStart(2, '0')}</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4" />
              <span>{song.xpReward} XP</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <Tabs defaultValue="chords">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="chords">Chords</TabsTrigger>
          <TabsTrigger value="tabs">Tabs</TabsTrigger>
          <TabsTrigger value="tips">Tips</TabsTrigger>
          <TabsTrigger value="skills">Skills</TabsTrigger>
        </TabsList>

        {/* Chords Tab */}
        <TabsContent value="chords" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Chord Progression</CardTitle>
              {song.chordProgression && (
                <CardDescription className="text-lg font-mono">
                  {song.chordProgression}
                </CardDescription>
              )}
            </CardHeader>
            <CardContent>
              {song.chords.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {song.chords.map(chordSymbol => {
                    const chordData = GUITAR_CHORDS[chordSymbol];
                    if (!chordData) {
                      return (
                        <div key={chordSymbol} className="text-center p-4 bg-gray-100 rounded">
                          <p className="font-bold text-xl">{chordSymbol}</p>
                          <p className="text-xs text-gray-600">Diagram coming soon</p>
                        </div>
                      );
                    }
                    return (
                      <div key={chordSymbol} className="flex justify-center">
                        <GuitarChordDiagram
                          chord={chordData}
                          size="md"
                          showFingers={true}
                          showName={true}
                        />
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-gray-600">This song uses a riff-based approach. Check the Tabs section.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tabs Tab */}
        <TabsContent value="tabs" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Guitar Tabs</CardTitle>
              <CardDescription>
                Play along with this tablature
              </CardDescription>
            </CardHeader>
            <CardContent>
              {song.tabs ? (
                <pre className="bg-gray-900 text-green-400 p-6 rounded-lg overflow-x-auto text-sm font-mono">
                  {song.tabs}
                </pre>
              ) : (
                <div className="text-center py-12 text-gray-600">
                  <Music2 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p>Tabs coming soon for this song!</p>
                </div>
              )}
            </CardContent>
          </Card>

          {song.lyrics && (
            <Card>
              <CardHeader>
                <CardTitle>Lyrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="whitespace-pre-line text-gray-700">
                  {song.lyrics}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Tips Tab */}
        <TabsContent value="tips" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-yellow-500" />
                Practice Tips
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {song.tips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg">
                    <Lightbulb className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{tip}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-blue-500" />
                Techniques Used
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {song.techniques.map((technique, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg"
                  >
                    <div className="h-2 w-2 bg-blue-600 rounded-full" />
                    <span className="text-sm font-medium">{technique}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Skills Tab */}
        <TabsContent value="skills" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Required Skills</CardTitle>
              <CardDescription>
                Make sure you're comfortable with these before attempting this song
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {song.requiredSkills.map((skill, idx) => (
                  <li key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="h-6 w-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-sm font-semibold">
                      {idx + 1}
                    </div>
                    <span className="text-gray-700">{skill}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-1">Earn {song.xpReward} XP</h4>
                  <p className="text-sm text-gray-700 mb-4">
                    Complete this song with 80%+ accuracy to earn XP and unlock more content
                  </p>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Trophy className="h-4 w-4" />
                    <span>Required Level: {song.requiredLevel}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Practice Button */}
      <Card className="sticky bottom-4 shadow-xl">
        <CardContent className="py-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold">Ready to play this song?</p>
              <p className="text-sm text-gray-600">
                Practice with real-time feedback and earn {song.xpReward} XP
              </p>
            </div>
            <Button size="lg" onClick={onStartPractice}>
              <Play className="h-5 w-5 mr-2" />
              Start Playing
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

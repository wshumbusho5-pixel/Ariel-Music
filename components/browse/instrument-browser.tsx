'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Guitar, Piano, Drum, Mic2, Music2, Award, Clock, Users, Star } from 'lucide-react';
import { LEARNING_PATHS, LearningPathData } from '@/lib/content/learning-paths';

interface InstrumentCategory {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
  instrumentTypes: {
    id: string;
    name: string;
    description: string;
    image?: string;
  }[];
}

const INSTRUMENT_CATEGORIES: InstrumentCategory[] = [
  {
    id: 'guitar',
    name: 'Guitar',
    icon: <Guitar className="h-6 w-6" />,
    description: 'Acoustic, electric, bass, and more',
    instrumentTypes: [
      {
        id: 'ACOUSTIC_GUITAR',
        name: 'Acoustic Guitar',
        description: 'Perfect for singer-songwriters and folk music. Natural, warm sound.',
      },
      {
        id: 'ELECTRIC_GUITAR',
        name: 'Electric Guitar',
        description: 'Rock, blues, jazz, and metal. Versatile with effects and amp control.',
      },
      {
        id: 'BASS_GUITAR',
        name: 'Bass Guitar',
        description: 'The backbone of any band. Groove, rhythm, and low-end power.',
      },
      {
        id: 'CLASSICAL_GUITAR',
        name: 'Classical Guitar',
        description: 'Nylon strings, fingerstyle technique, classical and flamenco music.',
      },
    ]
  },
  {
    id: 'piano',
    name: 'Piano & Keys',
    icon: <Piano className="h-6 w-6" />,
    description: 'Piano, keyboard, and synthesizer',
    instrumentTypes: [
      {
        id: 'PIANO',
        name: 'Piano',
        description: 'The foundation of music theory. Classical to modern pop.',
      },
      {
        id: 'KEYBOARD',
        name: 'Keyboard',
        description: 'Portable, versatile, perfect for home practice and performance.',
      },
    ]
  },
  {
    id: 'drums',
    name: 'Drums & Percussion',
    icon: <Drum className="h-6 w-6" />,
    description: 'Drum kits and percussion instruments',
    instrumentTypes: [
      {
        id: 'DRUMS',
        name: 'Drum Kit',
        description: 'The heartbeat of music. Learn rhythm, coordination, and power.',
      },
    ]
  },
  {
    id: 'vocals',
    name: 'Vocals',
    icon: <Mic2 className="h-6 w-6" />,
    description: 'Singing and vocal techniques',
    instrumentTypes: [
      {
        id: 'VOCALS',
        name: 'Singing',
        description: 'Develop your voice, breath control, and performance confidence.',
      },
    ]
  },
];

interface InstrumentBrowserProps {
  onSelectPath?: (path: LearningPathData) => void;
}

export function InstrumentBrowser({ onSelectPath }: InstrumentBrowserProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('guitar');
  const [selectedInstrument, setSelectedInstrument] = useState<string>('ACOUSTIC_GUITAR');

  const currentCategory = INSTRUMENT_CATEGORIES.find(c => c.id === selectedCategory);
  const pathsForInstrument = LEARNING_PATHS.filter(p => p.instrumentType === selectedInstrument);

  return (
    <div className="space-y-6">
      {/* Category Selection */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {INSTRUMENT_CATEGORIES.map(category => (
          <Card
            key={category.id}
            className={`cursor-pointer transition-all hover:shadow-lg ${
              selectedCategory === category.id
                ? 'ring-2 ring-blue-500 bg-blue-50'
                : 'hover:bg-gray-50'
            }`}
            onClick={() => {
              setSelectedCategory(category.id);
              setSelectedInstrument(category.instrumentTypes[0].id);
            }}
          >
            <CardContent className="pt-6 pb-4 text-center">
              <div className="flex justify-center mb-3">
                <div className={`p-3 rounded-full ${
                  selectedCategory === category.id ? 'bg-blue-500 text-white' : 'bg-gray-100'
                }`}>
                  {category.icon}
                </div>
              </div>
              <h3 className="font-semibold">{category.name}</h3>
              <p className="text-xs text-gray-600 mt-1">{category.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Instrument Type Selection */}
      {currentCategory && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {currentCategory.icon}
              Choose Your {currentCategory.name} Type
            </CardTitle>
            <CardDescription>
              Select the specific instrument you want to learn
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={selectedInstrument} onValueChange={setSelectedInstrument}>
              <TabsList className="grid w-full" style={{ gridTemplateColumns: `repeat(${currentCategory.instrumentTypes.length}, 1fr)` }}>
                {currentCategory.instrumentTypes.map(type => (
                  <TabsTrigger key={type.id} value={type.id}>
                    {type.name}
                  </TabsTrigger>
                ))}
              </TabsList>

              {currentCategory.instrumentTypes.map(type => (
                <TabsContent key={type.id} value={type.id} className="mt-4">
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 mb-4">
                    <p className="text-sm text-gray-700">{type.description}</p>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>
      )}

      {/* Learning Paths */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Learning Paths for {currentCategory?.instrumentTypes.find(t => t.id === selectedInstrument)?.name}</h2>

        {pathsForInstrument.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Music2 className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-600">No learning paths available yet for this instrument.</p>
              <p className="text-sm text-gray-500 mt-2">Check back soon - we're adding new content!</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pathsForInstrument.map(path => (
              <Card key={path.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant={
                      path.difficulty === 'BEGINNER' ? 'default' :
                      path.difficulty === 'INTERMEDIATE' ? 'secondary' :
                      'destructive'
                    }>
                      {path.difficulty}
                    </Badge>
                    {path.rating && (
                      <div className="flex items-center gap-1 text-sm">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">{path.rating}</span>
                      </div>
                    )}
                  </div>
                  <CardTitle className="text-xl">{path.title}</CardTitle>
                  <CardDescription className="line-clamp-2">
                    {path.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Stats */}
                  <div className="flex gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{path.estimatedHours}h</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Award className="h-4 w-4" />
                      <span>{path.lessonCount} lessons</span>
                    </div>
                    {path.enrolledCount && (
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span>{path.enrolledCount.toLocaleString()}</span>
                      </div>
                    )}
                  </div>

                  {/* Skills Preview */}
                  <div>
                    <p className="text-xs font-semibold text-gray-700 mb-2">You'll Learn:</p>
                    <ul className="space-y-1">
                      {path.skillsYouWillLearn.slice(0, 3).map((skill, idx) => (
                        <li key={idx} className="text-xs text-gray-600 flex items-start gap-2">
                          <span className="text-green-600 mt-0.5">✓</span>
                          <span>{skill}</span>
                        </li>
                      ))}
                      {path.skillsYouWillLearn.length > 3 && (
                        <li className="text-xs text-gray-500">
                          + {path.skillsYouWillLearn.length - 3} more skills
                        </li>
                      )}
                    </ul>
                  </div>

                  {/* Prerequisites */}
                  {path.prerequisites && path.prerequisites.length > 0 && (
                    <div className="pt-2 border-t">
                      <p className="text-xs text-gray-500">
                        Requires: {path.prerequisites.join(', ')}
                      </p>
                    </div>
                  )}

                  {/* Action Button */}
                  <Button
                    className="w-full"
                    onClick={() => onSelectPath?.(path)}
                  >
                    Start Learning
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

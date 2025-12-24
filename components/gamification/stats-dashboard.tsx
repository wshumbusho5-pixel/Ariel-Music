'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Trophy, Flame, Target, Clock, TrendingUp } from 'lucide-react';
import { getLevelInfo } from '@/lib/gamification/xp-system';
import type { UserStats } from '@/types';

interface StatsDashboardProps {
  stats: UserStats;
}

export function StatsDashboard({ stats }: StatsDashboardProps) {
  const levelInfo = getLevelInfo(stats.xp);

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Level & XP */}
      <Card className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Trophy className="h-5 w-5" />
            Level {levelInfo.level}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>{stats.xp} XP</span>
              <span>{stats.xp + levelInfo.xpForNextLevel} XP</span>
            </div>
            <Progress value={levelInfo.progress} className="h-2 bg-white/20" />
            <p className="text-xs opacity-90">
              {levelInfo.xpForNextLevel - levelInfo.currentXp} XP to next level
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Streak */}
      <Card className={stats.streak >= 7 ? 'bg-gradient-to-br from-orange-500 to-red-600 text-white' : ''}>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Flame className="h-5 w-5" />
            Streak
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold">{stats.streak}</div>
          <p className="text-sm mt-1 opacity-75">
            {stats.streak === 0 ? 'Start practicing!' : 'days in a row'}
          </p>
          {stats.streak >= 7 && (
            <Badge variant="secondary" className="mt-2">
              On fire! 🔥
            </Badge>
          )}
        </CardContent>
      </Card>

      {/* Lessons Completed */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Target className="h-5 w-5" />
            Lessons
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold">{stats.lessonsCompleted}</div>
          <p className="text-sm text-muted-foreground mt-1">
            completed
          </p>
        </CardContent>
      </Card>

      {/* Practice Time */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Practice Time
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold">
            {formatTime(stats.totalPracticeTime)}
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            total time
          </p>
        </CardContent>
      </Card>

      {/* Accuracy */}
      <Card className="md:col-span-2 lg:col-span-4">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Average Accuracy
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="text-5xl font-bold">
              {Math.round(stats.accuracy)}%
            </div>
            <div className="flex-1">
              <Progress value={stats.accuracy} className="h-3" />
            </div>
            <Badge variant={stats.accuracy >= 80 ? 'default' : 'secondary'}>
              {stats.accuracy >= 90 ? 'Excellent!' : stats.accuracy >= 80 ? 'Great!' : 'Keep practicing!'}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

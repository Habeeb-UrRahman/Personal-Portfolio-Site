import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, TrendingUp, Code, Clock } from 'lucide-react';

interface ActivityData {
  date: string;
  count: number;
  level: number; // 0-4 intensity level
}

export const CodingHeatmap: React.FC = () => {
  const [activityData, setActivityData] = useState<ActivityData[]>([]);
  const [stats, setStats] = useState({
    totalCommits: 0,
    currentStreak: 0,
    longestStreak: 0,
    averagePerDay: 0
  });

  useEffect(() => {
    generateMockActivityData();
  }, []);

  const generateMockActivityData = () => {
    const data: ActivityData[] = [];
    const today = new Date();
    const oneYearAgo = new Date(today.getFullYear() - 1, today.getMonth(), today.getDate());
    
    let totalCommits = 0;
    let currentStreak = 0;
    let longestStreak = 0;
    let currentStreakCount = 0;
    
    // Generate data for the past year
    for (let d = new Date(oneYearAgo); d <= today; d.setDate(d.getDate() + 1)) {
      const dateStr = d.toISOString().split('T')[0];
      
      // More activity on weekdays, less on weekends
      const isWeekend = d.getDay() === 0 || d.getDay() === 6;
      const baseChance = isWeekend ? 0.3 : 0.7;
      
      // Simulate periods of high activity (project work)
      const dayOfYear = Math.floor((d.getTime() - oneYearAgo.getTime()) / (1000 * 60 * 60 * 24));
      const isProjectPeriod = Math.sin(dayOfYear / 30) > 0.3; // Cyclical project periods
      
      const activityChance = baseChance * (isProjectPeriod ? 1.5 : 1);
      
      let count = 0;
      if (Math.random() < activityChance) {
        count = Math.floor(Math.random() * 8) + 1; // 1-8 commits
        if (isProjectPeriod) count *= 2; // More commits during project periods
      }
      
      totalCommits += count;
      
      // Calculate streaks
      if (count > 0) {
        currentStreakCount++;
      } else {
        if (currentStreakCount > longestStreak) {
          longestStreak = currentStreakCount;
        }
        currentStreakCount = 0;
      }
      
      // Determine intensity level (0-4)
      let level = 0;
      if (count > 0) level = 1;
      if (count > 3) level = 2;
      if (count > 7) level = 3;
      if (count > 12) level = 4;
      
      data.push({
        date: dateStr,
        count,
        level
      });
    }
    
    // Current streak is the most recent streak
    currentStreak = currentStreakCount;
    if (currentStreakCount > longestStreak) {
      longestStreak = currentStreakCount;
    }
    
    setActivityData(data);
    setStats({
      totalCommits,
      currentStreak,
      longestStreak,
      averagePerDay: Math.round((totalCommits / 365) * 10) / 10
    });
  };

  const getWeekdayLabels = () => ['Mon', 'Wed', 'Fri'];
  
  const getMonthLabels = () => {
    const months = [];
    const today = new Date();
    for (let i = 11; i >= 0; i--) {
      const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
      months.push(date.toLocaleDateString('en', { month: 'short' }));
    }
    return months;
  };

  const getLevelColor = (level: number) => {
    switch (level) {
      case 0: return 'bg-muted/30';
      case 1: return 'bg-green-500/30';
      case 2: return 'bg-green-500/50';
      case 3: return 'bg-green-500/70';
      case 4: return 'bg-green-500/90';
      default: return 'bg-muted/30';
    }
  };

  const weeks = [];
  for (let i = 0; i < activityData.length; i += 7) {
    weeks.push(activityData.slice(i, i + 7));
  }

  return (
    <Card className="bg-card/80 backdrop-blur-sm border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <Code className="w-6 h-6 text-primary" />
          <div>
            <h3 className="text-xl font-bold">Coding Activity</h3>
            <p className="text-sm text-muted-foreground font-normal">Past 12 months</p>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-3 bg-primary/5 rounded-lg">
            <Calendar className="w-5 h-5 text-primary mx-auto mb-1" />
            <div className="text-lg font-bold text-foreground">{stats.totalCommits}</div>
            <div className="text-xs text-muted-foreground">Total Activity</div>
          </div>
          <div className="text-center p-3 bg-green-500/5 rounded-lg">
            <TrendingUp className="w-5 h-5 text-green-500 mx-auto mb-1" />
            <div className="text-lg font-bold text-foreground">{stats.currentStreak}</div>
            <div className="text-xs text-muted-foreground">Current Streak</div>
          </div>
          <div className="text-center p-3 bg-blue-500/5 rounded-lg">
            <Calendar className="w-5 h-5 text-blue-500 mx-auto mb-1" />
            <div className="text-lg font-bold text-foreground">{stats.longestStreak}</div>
            <div className="text-xs text-muted-foreground">Longest Streak</div>
          </div>
          <div className="text-center p-3 bg-yellow-500/5 rounded-lg">
            <Clock className="w-5 h-5 text-yellow-500 mx-auto mb-1" />
            <div className="text-lg font-bold text-foreground">{stats.averagePerDay}</div>
            <div className="text-xs text-muted-foreground">Daily Average</div>
          </div>
        </div>

        {/* Heatmap */}
        <div className="overflow-x-auto">
          <div className="inline-block min-w-full">
            {/* Month labels */}
            <div className="flex text-xs text-muted-foreground mb-2 ml-8">
              {getMonthLabels().map((month, index) => (
                <div key={month} className="w-[52px] text-center" style={{ marginLeft: index === 0 ? 0 : '0px' }}>
                  {month}
                </div>
              ))}
            </div>
            
            <div className="flex">
              {/* Weekday labels */}
              <div className="flex flex-col text-xs text-muted-foreground mr-2">
                <div className="h-3"></div> {/* Spacer for month labels */}
                {getWeekdayLabels().map((day, index) => (
                  <div key={day} className="h-3 flex items-center" style={{ marginBottom: '2px', marginTop: index === 0 ? '2px' : '0' }}>
                    {day}
                  </div>
                ))}
              </div>
              
              {/* Heatmap grid */}
              <div className="flex gap-1">
                {weeks.map((week, weekIndex) => (
                  <div key={weekIndex} className="flex flex-col gap-1">
                    {week.map((day, dayIndex) => {
                      const date = new Date(day.date);
                      const isToday = date.toDateString() === new Date().toDateString();
                      
                      return (
                        <div
                          key={day.date}
                          className={`w-3 h-3 rounded-sm transition-all duration-200 hover:scale-125 cursor-pointer ${getLevelColor(day.level)} ${
                            isToday ? 'ring-2 ring-primary ring-offset-1 ring-offset-background' : ''
                          }`}
                          title={`${day.count} contributions on ${date.toLocaleDateString()}`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Less</span>
          <div className="flex gap-1">
            {[0, 1, 2, 3, 4].map(level => (
              <div
                key={level}
                className={`w-3 h-3 rounded-sm ${getLevelColor(level)}`}
              />
            ))}
          </div>
          <span>More</span>
        </div>
      </CardContent>
    </Card>
  );
};
import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Code, TrendingUp, Activity, Calendar } from 'lucide-react';

interface Repository {
  name: string;
  language: string;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  created_at: string;
  size: number;
}

interface LanguageData {
  name: string;
  count: number;
  percentage: number;
  color: string;
}

interface ActivityData {
  period: string;
  repos: number;
}

const COLORS = [
  'hsl(var(--primary))',
  'hsl(0 84% 60%)', 
  'hsl(142 71% 45%)',
  'hsl(47 96% 53%)',
  'hsl(262 83% 58%)',
  'hsl(200 98% 39%)',
  'hsl(24 70% 50%)'
];

export const GitHubLanguageAnalytics: React.FC = () => {
  const [languages, setLanguages] = useState<LanguageData[]>([]);
  const [activity, setActivity] = useState<ActivityData[]>([]);
  const [totalRepos, setTotalRepos] = useState(0);
  const [totalStars, setTotalStars] = useState(0);
  const [loading, setLoading] = useState(true);
  
  const username = 'Habeeb-UrRahman';

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch all repositories (increased limit)
        const response = await fetch(`https://api.github.com/users/${username}/repos?per_page=100`);
        const repos: Repository[] = await response.json();
        
        // Process language data
        const languageCount: { [key: string]: number } = {};
        let stars = 0;
        
        repos.forEach(repo => {
          if (repo.language) {
            languageCount[repo.language] = (languageCount[repo.language] || 0) + 1;
          }
          stars += repo.stargazers_count;
        });

        const totalReposWithLang = Object.values(languageCount).reduce((a, b) => a + b, 0);
        
        const languageData: LanguageData[] = Object.entries(languageCount)
          .sort(([,a], [,b]) => b - a)
          .slice(0, 6)
          .map(([name, count], index) => ({
            name,
            count,
            percentage: Math.round((count / totalReposWithLang) * 100),
            color: COLORS[index % COLORS.length]
          }));

        // Process activity data (repos created by year)
        const activityCount: { [key: string]: number } = {};
        repos.forEach(repo => {
          const year = new Date(repo.created_at).getFullYear().toString();
          activityCount[year] = (activityCount[year] || 0) + 1;
        });

        const activityData: ActivityData[] = Object.entries(activityCount)
          .sort(([a], [b]) => parseInt(a) - parseInt(b))
          .slice(-5) // Last 5 years
          .map(([period, repos]) => ({ period, repos }));

        setLanguages(languageData);
        setActivity(activityData);
        setTotalRepos(repos.length);
        setTotalStars(stars);
      } catch (error) {
        console.error('Failed to fetch GitHub data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border/30 animate-pulse">
        <div className="h-6 bg-muted/50 rounded mb-4 w-1/2"></div>
        <div className="h-64 bg-muted/50 rounded"></div>
      </div>
    );
  }

  return (
    <div className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border/30">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-1 flex items-center gap-2">
          <Code className="w-5 h-5 text-primary" />
          Code Analytics
        </h3>
        <p className="text-xs text-muted-foreground">Live data from GitHub repositories</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="text-center p-3 bg-primary/5 rounded-lg">
          <Activity className="w-5 h-5 text-primary mx-auto mb-1" />
          <div className="text-lg font-bold text-foreground">{totalRepos}</div>
          <div className="text-xs text-muted-foreground">Repositories</div>
        </div>
        <div className="text-center p-3 bg-yellow-500/10 rounded-lg">
          <TrendingUp className="w-5 h-5 text-yellow-600 mx-auto mb-1" />
          <div className="text-lg font-bold text-foreground">{totalStars}</div>
          <div className="text-xs text-muted-foreground">Total Stars</div>
        </div>
      </div>

      {/* Language Distribution */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-foreground mb-3">Language Distribution</h4>
        <div className="h-48 mb-4">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={languages}
                dataKey="count"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={60}
                innerRadius={25}
                paddingAngle={2}
              >
                {languages.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value: number, name: string) => [`${value} repos`, name]}
                contentStyle={{
                  background: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        
        <div className="grid grid-cols-2 gap-2">
          {languages.slice(0, 4).map((lang, index) => (
            <div key={lang.name} className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: lang.color }}
              ></div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-medium text-foreground truncate">{lang.name}</div>
                <div className="text-xs text-muted-foreground">{lang.percentage}%</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Yearly Activity */}
      <div>
        <h4 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          Repository Creation Activity
        </h4>
        <div className="h-24">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={activity}>
              <XAxis 
                dataKey="period" 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }}
              />
              <YAxis hide />
              <Tooltip 
                formatter={(value: number) => [`${value} repos`, 'Created']}
                contentStyle={{
                  background: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px'
                }}
              />
              <Bar 
                dataKey="repos" 
                fill="hsl(var(--primary))" 
                radius={[2, 2, 0, 0]}
                opacity={0.8}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
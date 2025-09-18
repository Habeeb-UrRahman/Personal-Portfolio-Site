import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, GitFork, Eye, Users, BookOpen, Calendar } from 'lucide-react';

interface GitHubUser {
  name: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  avatar_url: string;
}

interface Repository {
  name: string;
  description: string;
  stargazers_count: number;
  forks_count: number;
  watchers_count: number;
  language: string;
  html_url: string;
  updated_at: string;
}

export const GitHubStats: React.FC = () => {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const username = 'Habeeb-UrRahman'; // Your GitHub username

  useEffect(() => {
    const fetchGitHubData = async () => {
      try {
        setLoading(true);
        
        // Fetch user data
        const userResponse = await fetch(`https://api.github.com/users/${username}`);
        if (!userResponse.ok) throw new Error('Failed to fetch user data');
        const userData = await userResponse.json();
        setUser(userData);

        // Fetch repositories
        const reposResponse = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`);
        if (!reposResponse.ok) throw new Error('Failed to fetch repositories');
        const reposData = await reposResponse.json();
        setRepos(reposData);
        
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchGitHubData();
  }, []);

  if (loading) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="h-32 bg-muted/50 rounded-lg"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 bg-muted/50 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <Card className="border-destructive/50">
        <CardContent className="p-6 text-center">
          <p className="text-destructive">Failed to load GitHub data: {error}</p>
        </CardContent>
      </Card>
    );
  }

  if (!user) return null;

  const joinDate = new Date(user.created_at).getFullYear();
  const totalStars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);

  return (
    <Card className="bg-card/80 backdrop-blur-sm border-border/50 card-hover">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <img 
              src={user.avatar_url} 
              alt={user.name}
              className="w-8 h-8 rounded-full ring-1 ring-primary/30"
            />
            <div>
              <p className="text-sm font-medium text-foreground">GitHub</p>
              <p className="text-xs text-muted-foreground">@{username}</p>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-4 gap-3">
          <div className="text-center p-2 rounded-lg bg-primary/5">
            <div className="text-lg font-semibold text-foreground">{user.public_repos}</div>
            <div className="text-xs text-muted-foreground">Repos</div>
          </div>
          <div className="text-center p-2 rounded-lg bg-primary/5">
            <div className="text-lg font-semibold text-foreground">{user.followers}</div>
            <div className="text-xs text-muted-foreground">Followers</div>
          </div>
          <div className="text-center p-2 rounded-lg bg-primary/5">
            <div className="text-lg font-semibold text-foreground">{totalStars}</div>
            <div className="text-xs text-muted-foreground">Stars</div>
          </div>
          <div className="text-center p-2 rounded-lg bg-primary/5">
            <div className="text-lg font-semibold text-foreground">{new Date().getFullYear() - joinDate}+</div>
            <div className="text-xs text-muted-foreground">Years</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
import React from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Play, Pause } from 'lucide-react';
import { Voice } from '../lib/utils';

interface VoiceCardProps {
  voice: Voice;
  isPlaying: boolean;
  onPlay: (voice: Voice) => void;
}

export function VoiceCard({ voice, isPlaying, onPlay }: VoiceCardProps) {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getAvatarUrl = (name: string) => {
    const seed = name.replace(/\s+/g, '').toLowerCase();
    return `https://source.unsplash.com/150x150/?portrait,headshot&seed=${seed}`;
  };

  return (
    <Card className="w-full hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <Avatar className="h-12 w-12 flex-shrink-0">
            <AvatarImage 
              src={getAvatarUrl(voice.name)} 
              alt={voice.name}
              className="object-cover"
            />
            <AvatarFallback className="text-sm font-medium">
              {getInitials(voice.name)}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-lg leading-tight mb-1">
                  {voice.name}
                </h3>
                <div className="text-sm text-gray-600 mb-2">
                  <span className="font-medium">{voice.gender}</span>
                  {voice.personalities && (
                    <span className="ml-2 text-xs bg-gray-100 px-2 py-1 rounded">
                      {voice.personalities}
                    </span>
                  )}
                </div>
                <div className="text-sm text-gray-700 space-y-1">
                  <div><span className="font-medium">Language:</span> {voice.language}</div>
                  <div><span className="font-medium">Country:</span> {voice.country}</div>
                  {voice.categories && (
                    <div><span className="font-medium">Categories:</span> {voice.categories}</div>
                  )}
                </div>
              </div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPlay(voice)}
                className="flex-shrink-0 h-10 w-10 p-0"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

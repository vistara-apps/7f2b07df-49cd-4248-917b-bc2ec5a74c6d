'use client';

import { SportEvent } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { formatOdds, formatTime, formatDate } from '@/lib/utils';
import { Clock, TrendingUp } from 'lucide-react';

interface EventCardProps {
  event: SportEvent;
  onBet: (event: SportEvent, selection: string, odds: number) => void;
}

export function EventCard({ event, onBet }: EventCardProps) {
  const isLive = event.status === 'live';
  const isUpcoming = event.status === 'upcoming';

  return (
    <Card className="hover:bg-surface/80 transition-colors duration-200">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-accent">{event.sport}</span>
            {isLive && (
              <span className="flex items-center text-xs text-success">
                <div className="w-2 h-2 bg-success rounded-full mr-1 animate-pulse"></div>
                LIVE
              </span>
            )}
          </div>
          <div className="flex items-center text-xs text-muted-foreground">
            <Clock className="w-3 h-3 mr-1" />
            {formatTime(event.startTime)} • {formatDate(event.startTime)}
          </div>
        </div>

        <div className="space-y-3">
          <div className="text-center">
            <h3 className="font-semibold text-white text-sm">
              {event.homeTeam} vs {event.awayTeam}
            </h3>
            {isLive && event.homeScore !== undefined && event.awayScore !== undefined && (
              <div className="text-lg font-bold text-accent mt-1">
                {event.homeScore} - {event.awayScore}
              </div>
            )}
          </div>

          {isUpcoming && (
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onBet(event, event.homeTeam, event.homeOdds)}
                className="flex flex-col py-3 h-auto"
              >
                <span className="text-xs text-muted-foreground">{event.homeTeam}</span>
                <span className="font-semibold text-accent">{formatOdds(event.homeOdds)}</span>
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => onBet(event, event.awayTeam, event.awayOdds)}
                className="flex flex-col py-3 h-auto"
              >
                <span className="text-xs text-muted-foreground">{event.awayTeam}</span>
                <span className="font-semibold text-accent">{formatOdds(event.awayOdds)}</span>
              </Button>
            </div>
          )}

          {event.drawOdds && isUpcoming && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onBet(event, 'Draw', event.drawOdds!)}
              className="w-full flex items-center justify-center space-x-2"
            >
              <span className="text-xs text-muted-foreground">Draw</span>
              <span className="font-semibold text-accent">{formatOdds(event.drawOdds)}</span>
            </Button>
          )}
        </div>

        <div className="flex items-center justify-center mt-3 pt-3 border-t border-border">
          <button className="flex items-center text-xs text-muted-foreground hover:text-accent transition-colors duration-200">
            <TrendingUp className="w-3 h-3 mr-1" />
            View AI Prediction
          </button>
        </div>
      </CardContent>
    </Card>
  );
}

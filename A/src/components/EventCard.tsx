import { Event, EventStatus } from '../types/event';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Clock, MapPin, ChevronRight, Star } from 'lucide-react';

interface EventCardProps {
  event: Event;
  status: EventStatus;
  isNextUp?: boolean;
  onClick?: () => void;
  onRatingChange?: (rating: number) => void;
}

export function EventCard({ event, status, isNextUp, onClick, onRatingChange }: EventCardProps) {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  };

  const getStatusBadge = () => {
    if (isNextUp) {
      return <Badge className="bg-blue-500">Next Up</Badge>;
    }
    
    switch (status) {
      case 'current':
        return <Badge className="bg-green-500">In Progress</Badge>;
      case 'past':
        return <Badge variant="secondary">Completed</Badge>;
      case 'upcoming':
        return <Badge variant="outline">Upcoming</Badge>;
    }
  };

  const handleRating = (rating: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (onRatingChange) {
      onRatingChange(rating);
    }
  };

  const cardClassName = `transition-all cursor-pointer hover:shadow-lg active:scale-[0.98] ${
    isNextUp
      ? 'border-blue-500 border-2 shadow-lg bg-blue-50/50'
      : status === 'current'
      ? 'border-green-500 border-2 shadow-md bg-green-50/50'
      : status === 'past'
      ? 'opacity-60'
      : ''
  }`;

  return (
    <Card className={cardClassName} onClick={onClick}>
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start gap-2">
          <CardTitle className="flex-1">{event.title}</CardTitle>
          <div className="flex items-center gap-2">
            {getStatusBadge()}
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span>
            {formatTime(event.startTime)} - {formatTime(event.endTime)}
          </span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <MapPin className="w-4 h-4" />
          <span>{event.location}</span>
        </div>
        {event.description && (
          <p className="text-sm text-muted-foreground mt-2">
            {event.description}
          </p>
        )}
        
        {/* Rating */}
        <div className="pt-2 border-t">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Rate this event:</span>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={(e) => handleRating(star, e)}
                  className="transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-5 h-5 ${
                      star <= (event.rating || 0)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

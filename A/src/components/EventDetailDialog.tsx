import { Event } from '../types/event';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Clock, MapPin, Building2, Map } from 'lucide-react';
import { Button } from './ui/button';
import { Separator } from './ui/separator';

interface EventDetailDialogProps {
  event: Event | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function EventDetailDialog({
  event,
  open,
  onOpenChange,
}: EventDetailDialogProps) {
  if (!event) return null;

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long',
    });
  };

  const getDuration = () => {
    const diff = event.endTime.getTime() - event.startTime.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 0) {
      return `${hours} hr ${minutes} min`;
    }
    return `${minutes} min`;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl">{event.title}</DialogTitle>
          <DialogDescription>
            {formatDate(event.startTime)}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 mt-0.5 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Time</p>
                <p>
                  {formatTime(event.startTime)} - {formatTime(event.endTime)}
                </p>
                <p className="text-sm text-muted-foreground">Duration: {getDuration()}</p>
              </div>
            </div>

            <Separator />

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 mt-0.5 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Location</p>
                <p>{event.location}</p>
                {(event.building || event.floor) && (
                  <p className="text-sm text-muted-foreground">
                    {event.building} {event.floor}
                  </p>
                )}
              </div>
            </div>

            {event.mapUrl && (
              <>
                <Separator />
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => window.open(event.mapUrl, '_blank')}
                >
                  <Map className="w-4 h-4 mr-2" />
                  View on Map
                </Button>
              </>
            )}

            {event.description && (
              <>
                <Separator />
                <div className="flex items-start gap-3">
                  <Building2 className="w-5 h-5 mt-0.5 text-muted-foreground" />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Details</p>
                    <p>{event.description}</p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

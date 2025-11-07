import { useState, useEffect } from 'react';
import { Event, EventStatus } from '../types/event';
import { EventCard } from './EventCard';
import { EventDetailDialog } from './EventDetailDialog';
import { Countdown } from './Countdown';
import { PhotoWall } from './PhotoWall';
import { FeedbackForm } from './FeedbackForm';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScrollArea } from './ui/scroll-area';
import { Card, CardContent } from './ui/card';
import { Bell, Clock, Camera } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { styleConfig } from '../config';

interface EventScheduleProps {
  events: Event[];
}

export function EventSchedule({ events: initialEvents }: EventScheduleProps) {
  const [events, setEvents] = useState(initialEvents);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [notifiedEvents, setNotifiedEvents] = useState<Set<string>>(new Set());
  const [activeTab, setActiveTab] = useState('schedule');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Notification logic
  useEffect(() => {
    if (!notificationsEnabled) return;

    const checkNotifications = () => {
      const now = new Date();
      
      events.forEach((event) => {
        const timeUntilStart = event.startTime.getTime() - now.getTime();
        const fifteenMinutes = 15 * 60 * 1000;
        
        if (
          timeUntilStart > 0 &&
          timeUntilStart <= fifteenMinutes &&
          !notifiedEvents.has(event.id)
        ) {
          toast.info(`Starting Soon: ${event.title}`, {
            description: `Event starts in 15 minutes at ${event.location}`,
            duration: 10000,
            icon: <Bell className="w-4 h-4" />,
          });
          setNotifiedEvents((prev) => new Set(prev).add(event.id));
        }
      });
    };

    checkNotifications();
    const notificationTimer = setInterval(checkNotifications, 60000);

    return () => clearInterval(notificationTimer);
  }, [events, notificationsEnabled, notifiedEvents]);

  const getEventStatus = (event: Event): EventStatus => {
    if (currentTime >= event.startTime && currentTime <= event.endTime) {
      return 'current';
    } else if (currentTime > event.endTime) {
      return 'past';
    } else {
      return 'upcoming';
    }
  };

  const getNextUpcomingEvent = () => {
    const upcomingEvents = events.filter(
      (event) => event.startTime > currentTime
    );
    
    if (upcomingEvents.length === 0) return null;
    
    return upcomingEvents.reduce((earliest, event) =>
      event.startTime < earliest.startTime ? event : earliest
    );
  };

  const handleEventClick = (event: Event) => {
    setSelectedEvent(event);
    setDialogOpen(true);
  };

  const handleRatingChange = (eventId: string, rating: number) => {
    setEvents((prevEvents) =>
      prevEvents.map((event) =>
        event.id === eventId ? { ...event, rating } : event
      )
    );
    toast.success('Rating saved!');
  };

  const nextEvent = getNextUpcomingEvent();

  // Color configuration
  const colorSchemes = {
    'Blue': {
      gradient: 'from-blue-50 to-blue-100',
      border: 'border-blue-200',
      text: 'text-blue-900',
      textMuted: 'text-blue-700',
      icon: 'text-blue-600',
    },
    'Green': {
      gradient: 'from-green-50 to-green-100',
      border: 'border-green-200',
      text: 'text-green-900',
      textMuted: 'text-green-700',
      icon: 'text-green-600',
    },
    'Purple': {
      gradient: 'from-purple-50 to-purple-100',
      border: 'border-purple-200',
      text: 'text-purple-900',
      textMuted: 'text-purple-700',
      icon: 'text-purple-600',
    },
    'Orange': {
      gradient: 'from-orange-50 to-orange-100',
      border: 'border-orange-200',
      text: 'text-orange-900',
      textMuted: 'text-orange-700',
      icon: 'text-orange-600',
    },
  };

  const colors = colorSchemes[styleConfig.nextUpColor as keyof typeof colorSchemes] || colorSchemes['Blue'];

  // Group events by day
  const eventsByDay = events.reduce((acc, event) => {
    if (!acc[event.day]) {
      acc[event.day] = [];
    }
    acc[event.day].push(event);
    return acc;
  }, {} as Record<number, Event[]>);

  // Sort events by time within each day
  Object.keys(eventsByDay).forEach((day) => {
    eventsByDay[Number(day)].sort(
      (a, b) => a.startTime.getTime() - b.startTime.getTime()
    );
  });

  const days = Object.keys(eventsByDay).sort((a, b) => Number(a) - Number(b));
  
  const formatDate = (events: Event[]) => {
    if (events.length === 0) return '';
    return events[0].startTime.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      weekday: 'long',
    });
  };

  // Find last event on last day
  const lastDay = Math.max(...days.map(Number));
  const lastEvent = eventsByDay[lastDay]?.[eventsByDay[lastDay].length - 1];
  const showFeedbackForm = lastEvent?.isFeedbackSession;

  return (
    <div className="w-full max-w-4xl mx-auto p-4 space-y-6">
      <div className="text-center space-y-3">
        <h1>Event Schedule</h1>
        <p className="text-muted-foreground">
          {currentTime.toLocaleString('en-US', {
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          })}
        </p>
      </div>

      {nextEvent && (
        <Card 
          className={`bg-gradient-to-br ${colors.gradient} ${colors.border} cursor-pointer transition-all hover:shadow-md hover:scale-[1.02]`}
          onClick={() => handleEventClick(nextEvent)}
        >
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center gap-4">
              <div className="flex items-center gap-2">
                <Clock className={`w-5 h-5 ${colors.icon}`} />
                <h3 className={colors.text}>Next Up</h3>
              </div>
              <h2 className={colors.text}>{nextEvent.title}</h2>
              <p className={`text-sm ${colors.textMuted}`}>
                {nextEvent.location} · {nextEvent.startTime.toLocaleTimeString('en-US', {
                  hour: '2-digit',
                  minute: '2-digit',
                  hour12: false,
                })}
              </p>
              <div className="flex flex-col items-center gap-2 mt-2">
                <p className={`text-xs ${colors.textMuted}`}>Countdown</p>
                <div className={colors.text}>
                  <Countdown 
                    targetTime={nextEvent.startTime}
                    className="justify-center"
                    numberClassName="text-3xl font-semibold"
                    labelClassName="text-base"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <Switch
            id="notifications"
            checked={notificationsEnabled}
            onCheckedChange={setNotificationsEnabled}
          />
          <Label htmlFor="notifications">Enable notifications</Label>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
          <TabsTrigger value="photos" className="gap-2">
            <Camera className="w-4 h-4" />
            Photo Wall
          </TabsTrigger>
        </TabsList>

        <TabsContent value="schedule" className="space-y-4">
          <Tabs defaultValue={days[0]} className="w-full">
            <TabsList className="grid w-full" style={{ gridTemplateColumns: `repeat(${days.length}, 1fr)` }}>
              {days.map((day) => (
                <TabsTrigger key={day} value={day}>
                  Day {day}
                </TabsTrigger>
              ))}
            </TabsList>

            {days.map((day) => (
              <TabsContent key={day} value={day} className="space-y-4">
                <div className="text-center py-2">
                  <p className="text-sm text-muted-foreground">
                    {formatDate(eventsByDay[Number(day)])}
                  </p>
                </div>

                <ScrollArea className="h-[600px] pr-4">
                  <div className="space-y-3">
                    {eventsByDay[Number(day)].map((event) => {
                      const status = getEventStatus(event);
                      const isNextUp = nextEvent?.id === event.id;
                      
                      return (
                        <div key={event.id}>
                          <EventCard
                            event={event}
                            status={status}
                            isNextUp={isNextUp}
                            onClick={() => handleEventClick(event)}
                            onRatingChange={(rating) => handleRatingChange(event.id, rating)}
                          />
                          
                          {/* Show feedback form after last event */}
                          {event.isFeedbackSession && showFeedbackForm && (
                            <div className="mt-6">
                              <FeedbackForm />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </ScrollArea>
              </TabsContent>
            ))}
          </Tabs>
        </TabsContent>

        <TabsContent value="photos">
          <PhotoWall />
        </TabsContent>
      </Tabs>

      <EventDetailDialog
        event={selectedEvent}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </div>
  );
}

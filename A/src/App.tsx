import { EventSchedule } from './components/EventSchedule';
import { events } from './data/events';
import { Toaster } from './components/ui/sonner';
import { styleConfig } from './config';

export default function App() {
  // Apply font settings
  const fontClass = 
    styleConfig.fontFamily === 'PingFang' ? 'font-pingfang' :
    styleConfig.fontFamily === 'Source Han Sans' ? 'font-source-han' :
    '';

  return (
    <div 
      className={`min-h-screen bg-background py-8 ${fontClass}`}
      style={{ 
        transform: `scale(${styleConfig.scale})`,
        transformOrigin: 'top center',
      }}
    >
      <EventSchedule events={events} />
      <Toaster position="top-center" />
    </div>
  );
}

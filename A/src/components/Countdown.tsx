import { useState, useEffect } from 'react';

interface CountdownProps {
  targetTime: Date;
  className?: string;
  numberClassName?: string;
  labelClassName?: string;
}

export function Countdown({ targetTime, className = '', numberClassName = '', labelClassName = '' }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<{
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const difference = targetTime.getTime() - now.getTime();

      if (difference <= 0) {
        return null;
      }

      const hours = Math.floor(difference / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      return { hours, minutes, seconds };
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetTime]);

  if (!timeLeft) {
    return <span className="text-green-600">Starting Soon</span>;
  }

  const formatNumber = (num: number) => num.toString().padStart(2, '0');

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <div className="flex items-baseline gap-1">
        {timeLeft.hours > 0 && (
          <>
            <span className={`tabular-nums ${numberClassName}`}>{formatNumber(timeLeft.hours)}</span>
            <span className={`text-xs ${labelClassName}`}>hr</span>
          </>
        )}
        <span className={`tabular-nums ${numberClassName}`}>{formatNumber(timeLeft.minutes)}</span>
        <span className={`text-xs ${labelClassName}`}>min</span>
        <span className={`tabular-nums ${numberClassName}`}>{formatNumber(timeLeft.seconds)}</span>
        <span className={`text-xs ${labelClassName}`}>sec</span>
      </div>
    </div>
  );
}

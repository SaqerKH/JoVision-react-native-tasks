import { useState, useEffect } from 'react';

const useCurrentTime = () => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      console.log('tick from interval', intervalId);
      setNow(new Date());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return {
    time: now.toLocaleTimeString(),
    date: now.toLocaleDateString(undefined, {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }),
  };
};

export default useCurrentTime;
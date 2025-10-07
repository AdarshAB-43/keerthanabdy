export const calculateTimeLeft = (targetDate: Date) => {
  const now = new Date();
  const difference = targetDate.getTime() - now.getTime();

  if (difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      percentage: 100,
      isComplete: true
    };
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);

  // Calculate percentage based on year progress
  const startOfYear = new Date(targetDate.getFullYear() - 1, 0, 1);
  const totalTime = targetDate.getTime() - startOfYear.getTime();
  const elapsed = now.getTime() - startOfYear.getTime();
  const percentage = Math.min(100, Math.max(0, (elapsed / totalTime) * 100));

  return {
    days,
    hours,
    minutes,
    seconds,
    percentage,
    isComplete: false
  };
};
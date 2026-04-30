import { useState, useEffect } from "react";

function App() {
  //Launch date 14 days from now
  const [launchDate] = useState(() => {
    const date = new Date();
    date.setDate(date.getDate() + 14);
    return date;
  });

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = launchDate.getTime() - new Date().getTime();

      if (difference > 0) {
        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [launchDate]);

  const formatNumber = (num) => String(num).padStart(2, "0");

  return (
    <main className="flex flex-col h-screen w-screen bg-linear-to-b from-[#2e2438] to-[hsl(236_21%_26%)]">
      <div
        className="flex flex-col gap-8 md:gap-20 justify-center items-center h-[70vh] w-full"
        style={{ background: "url('/images/bg-stars.svg')" }}
      >
        <div className="text-white text-2xl md:text-4xl flex flex-col items-center font-bold tracking-[0.3em]">
          <span className="text-center">WE'RE LAUNCHING SOON</span>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex gap-4 md:gap-8 text-5xl md:text-[6rem] text-[hsl(345_95%_68%)]">
            <span>{formatNumber(timeLeft.days)}</span>
            <span className="text-white">:</span>
            <span>{formatNumber(timeLeft.hours)}</span>
            <span className="text-white">:</span>
            <span>{formatNumber(timeLeft.minutes)}</span>
            <span className="text-white">:</span>
            <span>{formatNumber(timeLeft.seconds)}</span>
          </div>
          <div className="flex gap-8 md:gap-16 text-sm md:text-base text-white md:w-[700px] justify-around">
            <span>Days</span>
            <span>Hours</span>
            <span>Minutes</span>
            <span>Seconds</span>
          </div>
        </div>
      </div>
      <div className="flex justify-center gap-8 items-center bg-[url('/images/pattern-hills.svg')] h-[30vh] bg-no-repeat bg-cover ">
        <img
          src="/images/icon-facebook.svg"
          alt=""
          className="rounded-md hover:bg-[hsl(345_95%_68%)] cursor-pointer transition-all p-2"
        />
        <img
          src="/images/icon-pinterest.svg"
          alt=""
          className="rounded-md hover:bg-[hsl(345_95%_68%)] cursor-pointer transition-all p-2"
        />
        <img
          src="/images/icon-instagram.svg"
          alt=""
          className="rounded-md hover:bg-[hsl(345_95%_68%)] cursor-pointer transition-all p-2"
        />
      </div>
    </main>
  );
}

export default App;

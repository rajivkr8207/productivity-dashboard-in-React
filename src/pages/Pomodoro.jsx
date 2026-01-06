import React, { useEffect, useRef, useState } from "react";

const WORK_TIME = 25 * 60;
const BREAK_TIME = 5 * 60;
const Pomodoro = () => {
  const [time, setTime] = useState(WORK_TIME);
  const [_, setIsRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);

  const intervalRef = useRef(null);

  const StartTimer = () => {
    if (intervalRef.current) return;

    setIsRunning(true);
    intervalRef.current = setInterval(() => {
      setTime((prev) => {
        if (prev < 1) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
          setIsRunning(false);
          if (isBreak) {
            setIsBreak(false);
            setTime(WORK_TIME);
          } else {
            setIsBreak(true);
            setTime(BREAK_TIME);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };
  const pauseTimer = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setIsRunning(false);
  };

  const resetTimer = () => {
    pauseTimer();
    if(isBreak){
      setTime(BREAK_TIME);
    }else{
      setTime(WORK_TIME)
    }
  };
  const breakTimer = () => {
    pauseTimer();
    setIsBreak(true);
    setTime(BREAK_TIME);
  };
  const pomodoroTimer = () => {
    pauseTimer();
    setIsBreak(false);
    setTime(WORK_TIME);
  };

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  const formatTimer = (second) => {
    const m = Math.floor(second / 60);
    const s = Math.floor(second % 60);
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };
  return (
    <>
      <div className="flex flex-col items-center justify-center bg-white/30 rounded-2xl lg:p-8 p-2 shadow-lg w-full max-w-md mx-auto">
        <h1
          className="text-3xl font-bold mb-8 text-center"
          style={{ letterSpacing: "0.1em" }}
        >
          {isBreak ? "Break" : "Pomodoro"}
        </h1>
        <div className="text-8xl font-semibold">{formatTimer(time)}</div>
        <div className="flex justify-between w-full mt-8 gap-4">
          <button
            onClick={StartTimer}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-full transition"
          >
            Start
          </button>
          <button
            onClick={pauseTimer}
            className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 px-4 rounded-full transition"
          >
            Pause
          </button>
          <button
            onClick={resetTimer}
            className="flex-1 bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-full transition"
          >
            Reset
          </button>
          {isBreak ? 
           <button
           onClick={pomodoroTimer}
           className="flex-1 bg-blue-500 text-sm hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-full transition"
         >
          Pomodoro
         </button>:
         <button
         onClick={breakTimer}
         className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-full transition"
       >
         Break
       </button>
        }
        
        </div>
      </div>
    </>
  );
};

export default Pomodoro;

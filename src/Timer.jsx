import React, { useState } from "react";

const Timer = () => {
    const [hours, setHours] = useState(0);
    const [minutes, setMinutes] = useState(0);
    const [seconds, setSeconds] = useState(0);
    const [intervalId, setIntervalId] = useState(null);
    const [isRunning, setIsRunning] = useState(false); 

    const handleChange = (type, val) => {
        const value = Math.max(0, parseInt(val) || 0);
        if (type === "sec") setSeconds(value);
        if (type === "min") setMinutes(value);
        if (type === "hrs") setHours(value);
    };

    const toggleTimer = () => {
        if (isRunning) {
            clearInterval(intervalId);
            setIntervalId(null);
            setIsRunning(false);
        } else {
            const id = setInterval(() => {
                setSeconds((prevSeconds) => {
                    if (prevSeconds > 0) return prevSeconds - 1;

                    setMinutes((prevMinutes) => {
                        if (prevMinutes > 0) {
                            setSeconds(59);
                            return prevMinutes - 1;
                        }

                        setHours((prevHours) => {
                            if (prevHours > 0) {
                                setMinutes(59);
                                setSeconds(59);
                                return prevHours - 1;
                            }

                            clearInterval(id);
                            setIntervalId(null);
                            setIsRunning(false);
                            return 0;
                        });

                        return 0;
                    });

                    return 0;
                });
            }, 1000);

            setIntervalId(id);
            setIsRunning(true);
        }
    };

    const resetTimer = () => {
        clearInterval(intervalId);
        setIntervalId(null);
        setIsRunning(false);
        setHours(0);
        setMinutes(0);
        setSeconds(0);
    };

    return (
        <div className="flex flex-col items-center justify-center w-full mt-10 gap-6">
            <h1 className="text-2xl font-bold">Countdown Timer</h1>
            <div className="flex gap-4">
                <span>
                    Hrs{" "}
                    <input
                        type="number"
                        className="w-20 p-2 border rounded"
                        value={hours}
                        onChange={(e) => handleChange("hrs", e.target.value)}
                    />
                </span>
                <span>
                    Min{" "}
                    <input
                        type="number"
                        className="w-20 p-2 border rounded"
                        value={minutes}
                        onChange={(e) => handleChange("min", e.target.value)}
                    />
                </span>
                <span>
                    Sec{" "}
                    <input
                        type="number"
                        className="w-20 p-2 border rounded"
                        value={seconds}
                        onChange={(e) => handleChange("sec", e.target.value)}
                    />
                </span>
            </div>
            <div className="flex gap-4">
                <button
                    className={`px-4 py-2 text-white rounded-md ${
                        isRunning ? "bg-yellow-500 hover:bg-yellow-600" : "bg-green-600 hover:bg-green-700"
                    }`}
                    onClick={toggleTimer}
                >
                    {isRunning ? "Pause" : "Start"}
                </button>
                <button
                    className="px-4 py-2 text-white bg-red-600 rounded-md hover:bg-red-700"
                    onClick={resetTimer}
                >
                    Reset
                </button>
            </div>
        </div>
    );
};

export default Timer;

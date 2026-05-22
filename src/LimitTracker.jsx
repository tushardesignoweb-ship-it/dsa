import React, { useEffect, useState } from 'react';

const LimitTracker = () => {
    const [trackers, setTrackers] = useState([]); // Stores progress bars
    const [width, setWidth] = useState([]); // Stores width % for each tracker
    const [activeBars, setActiveBars] = useState(new Set()); // Tracks indexes of active bars

    const addTrackers = () => {
        if (trackers.length < 6) {
            setTrackers(prev => [...prev, prev.length]);
            setWidth(prev => [...prev, 0]);
        }
    };

    useEffect(() => {
        const updateProgress = () => {
            let updatedActiveBars = new Set(activeBars);

            while (updatedActiveBars.size < 3) {
                const nextIndex = width.findIndex((w, i) => w < 100 && !updatedActiveBars.has(i));
                if (nextIndex !== -1) {
                    updatedActiveBars.add(nextIndex);
                } else {
                    break; 
                }
            }

            setActiveBars(updatedActiveBars);

            setWidth(prevWidth => {
                return prevWidth.map((w, i) => {
                    if (updatedActiveBars.has(i) && w < 100) {
                        return w + 1;
                    }
                    return w;
                });
            });

            updatedActiveBars.forEach(i => {
                if (width[i] >= 100) {
                    updatedActiveBars.delete(i);
                }
            });

            setActiveBars(updatedActiveBars);
        };

        const interval = setInterval(updateProgress, 50);
        return () => clearInterval(interval);
    }, [width, activeBars]);

    return (
        <div className='w-1/2 m-auto space-y-5 mt-16'>
            <h2 className='text-3xl'>Limit Tracker System</h2>
            <div className='flex gap-4'>
                <button
                    className='text-base bg-blue-500 rounded-sm px-4 py-1 text-white cursor-pointer hover:bg-blue-600 transition-all'
                    onClick={addTrackers}
                >
                    Click Me
                </button>
                <button
                    className='text-base bg-red-500 rounded-sm px-4 py-1 text-white cursor-pointer hover:bg-red-600 transition-all'
                    onClick={() => {
                        setTrackers([]);
                        setWidth([]);
                        setActiveBars(new Set());
                    }}
                >
                    Reset
                </button>
                <span>Max Active: 3</span>
            </div>
            <div className='space-y-4'>
                {trackers.map((item, index) => (
                    <div key={index} className='border-2 h-10 rounded-sm overflow-hidden'>
                        <div className='bg-pink-200 h-full transition-all duration-300' style={{ width: `${width[index] || 0}%` }}></div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LimitTracker;

import React, { useEffect, useState } from "react";

const GridLights = () => {

    const [queue, setQueue] = useState([
        { id: 1, isOn: false },
        { id: 2, isOn: false },
        { id: 3, isOn: false },
        { id: 4, isOn: false },
        { id: 5, isOn: false },
        { id: 6, isOn: false },
        { id: 7, isOn: false },
        { id: 8, isOn: false },
        { id: 9, isOn: false },
    ]);

    const [order, setOrder] = useState([]);

    const handleClick = (id) => {
        if (order.includes(id)) return
        setQueue(prevQueue => {
            return prevQueue.map(item =>
                item.id === id ? { ...item, isOn: true } : item
            );
        });
        setOrder(prevOrder => [...prevOrder, id]);
    };

    useEffect(() => {
        if (order.length === queue.length) {
            const deactivateLights = () => {
                const reversedOrder = [...order].reverse();
                reversedOrder.forEach((id, index) => {
                    setTimeout(() => {
                        setQueue(prevQueue =>
                            prevQueue.map(item =>
                                item.id === id ? { ...item, isOn: false } : item
                            )
                        );
                    }, index * 300);
                });
                setOrder([]);
            };
            setTimeout(() => {
                deactivateLights();
            }, 500);
        }
    }, [order, queue.length]);

    return (
        <div className="flex justify-center items-center h-screen">
            <div className="grid grid-cols-3 gap-4">
                {queue?.map((_, index) => (
                    <div
                        key={index}
                        className={`w-24 h-24 bg-gray-300 border border-gray-400 cursor-pointer ${_.isOn ? 'bg-green-500' : 'bg-gray-300'}`}
                        onClick={() => handleClick(_?.id)}
                    ></div>
                ))}
            </div>
        </div>
    );
};

export default GridLights;
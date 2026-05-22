import React, { useEffect, useMemo, useState } from "react";

const MemoryGame = () => {
    const [gridSize, setGridSize] = useState(4);
    const [queue, setQueue] = useState([]);
    const [gridArray, setGridArray] = useState([]);
    const [selectedCell, setSelectedCell] = useState([])

    const totalCells = useMemo(() => (
        gridSize * gridSize
    ), [])

    useEffect(() => {
        let arr = Array.from({ length: totalCells })
        setGridArray(arr.map(() => Math.floor(Math.random() * 5)))
    }, [gridSize])
    console.log(queue);

    useEffect(() => {
        let timer;

        if (selectedCell?.length == 2) {
            timer = setTimeout(() => {
                setSelectedCell([]);
            }, 1000);
        }

        if (queue?.length > 0 && queue[0] === queue[1]) {
            setTimeout(() => {
                alert("You won the game!s")
            }, 1000)
        }
        if (queue?.length === 2) {
            setQueue([])
        }
        return () => {
            if (timer) clearTimeout(timer);
        };
    }, [selectedCell, queue]);

    console.log(selectedCell);

    return (
        <div className="border w-fit mx-auto p-5 rounded-2xl mt-4">
            <h2 className="text-xl font-bold mb-2">Memory Game</h2>

            <div className="flex gap-2 mb-4">
                <span>Grid Size</span>
                <input
                    type="number"
                    min={2}
                    className="border px-2 w-16"
                    value={gridSize}
                    onChange={(e) => setGridSize(Number(e.target.value))}
                />
            </div>

            {/* Grid */}
            <div
                className="grid gap-2"
                style={{
                    gridTemplateColumns: `repeat(${gridSize}, 1fr)`
                }}
            >
                {gridArray?.map((_, index) => (
                    <div
                        key={index}
                        className="w-16 h-16 bg-gray-200 rounded-xl"
                        onClick={(e) => {
                            setQueue(prev => [...prev, Number(e.target.textContent)])
                            setSelectedCell(prev => [...prev, index])
                        }}
                    >
                        <p className={` m-auto text-gray-200 block w-full h-full p-1 rounded-xl ${selectedCell.includes(index) ? "bg-green-300 text-white" : ""}`}>{_}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MemoryGame;

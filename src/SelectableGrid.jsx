import React, { useState } from 'react';

const SelectableGrid = () => {
    const [selected, setSelected] = useState([]);
    const [isDragging, setIsDragging] = useState(false);

    const handleClick = (cell) => {
        if (selected.includes(cell)) {
            setSelected(selected.filter(item => item !== cell));
        } else {
            setSelected([...selected, cell]);
        }
    };

    const handleMouseDown = (cell) => {
        setIsDragging(true);
        setSelected([cell]);
    };

    const handleMouseOver = (cell) => {
        if (isDragging) {
            const startCell = selected[0];
            const endCell = cell;
            const newSelected = [];
            const startRow = Math.floor((startCell - 1) / 10);
            const startCol = (startCell - 1) % 10;
            const endRow = Math.floor((endCell - 1) / 10);
            const endCol = (endCell - 1) % 10;

            const minRow = Math.min(startRow, endRow);
            const maxRow = Math.max(startRow, endRow);
            const minCol = Math.min(startCol, endCol);
            const maxCol = Math.max(startCol, endCol);

            for (let i = minRow; i <= maxRow; i++) {
                for (let j = minCol; j <= maxCol; j++) {
                    newSelected.push(i * 10 + j + 1);
                }
            }
            setSelected(newSelected);
        }
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    const grid = [];
    for (let i = 1; i <= 100; i += 10) {
        const row = [];
        for (let j = 0; j < 10; j++) {
            row.push(i + j);
        }
        grid.push(row);
    }

    return (
        <div className="flex flex-col items-center">
            <h1 className="text-2xl font-bold mb-4">Selectable Grid</h1>
            <table className="border-collapse" onMouseUp={handleMouseUp}>
                <tbody>
                    {grid.map((row, rowIndex) => (
                        <tr key={rowIndex}>
                            {row.map(cell => (
                                <td
                                    key={cell}
                                    onMouseDown={() => handleMouseDown(cell)}
                                    onMouseOver={() => handleMouseOver(cell)}
                                    onClick={() => handleClick(cell)}
                                    className={`border p-4 cursor-pointer select-none ${
                                        selected.includes(cell) ? 'bg-blue-500 text-white' : ''
                                    }`}
                                >
                                    {cell}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
            <div className="mt-4">
                <h2 className="text-xl font-bold">Selected Cells:</h2>
                <div className="flex flex-wrap">
                    {selected.map(cell => (
                        <div key={cell} className="p-2 m-1 bg-blue-200 rounded">
                            {cell}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SelectableGrid;

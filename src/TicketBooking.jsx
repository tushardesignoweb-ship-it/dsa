import React, { useEffect, useState } from 'react';

const TicketBooking = () => {

    const [selectedSeats, setSelectedSeats] = useState([]);
    const [ticketCount, setTicketCount] = useState(1);

    // Hardcoded booked seats to match the image
    const bookedSeats = [
        'A9', 'B3', 'C4', 'C12', 'D4', 'F5', 'G2'
    ];

    const [rows, setRows] = useState([
        { id: 'A', type: 'regular', price: 150 },
        { id: 'B', type: 'regular', price: 150 },
        { id: 'C', type: 'regular', price: 150 },
        { id: 'D', type: 'premium', price: 250 },
        { id: 'E', type: 'premium', price: 250 },
        { id: 'F', type: 'premium', price: 250 },
        { id: 'G', type: 'vip', price: 350 },
        { id: 'H', type: 'vip', price: 350 },
    ])

    // Helper to generate seat numbers
    const seats = Array.from({ length: 12 }, (_, i) => i + 1);

    const getSeatStyle = (type, isBooked, isSelected) => {

        if (isBooked) {
            return 'bg-gray-500 text-white cursor-not-allowed border-gray-500';
        }
        if (isSelected) {
            return 'bg-green-500 text-white border-green-500';
        }

        switch (type) {
            case 'regular':
                return 'border-blue-300 text-blue-600  bg-blue-50';
            case 'premium':
                return 'border-purple-300 text-purple-600  bg-purple-50';
            case 'vip':
                return 'border-yellow-400 text-yellow-700  bg-yellow-50';
            case 'selected':
                return 'bg-green-500 border-green-400 text-green-700 ';
            default:
                return 'border-gray-200';
        }
    };
    console.log(ticketCount);

    const handleSelectSeats = (seatId, seatNumber) => {

        setSelectedSeats(prev => {
            let tempArr = []
            if (seatNumber <= 6) {
                for (let i = seatNumber; i < Number(seatNumber) + ticketCount; i++) {
                    let seat = String(seatId) + String(i)
                    tempArr.push(seat)
                }
                console.log(tempArr);
            }

            if (seatNumber >= 6) {
                for (let i = seatNumber; i < Number(seatNumber) + ticketCount; i++) {
                    let seat = String(seatId) + String(i)
                    tempArr.push(seat)
                }
                console.log(tempArr);
            }

            return prev.includes(seatId)
                ? prev.filter(id => id !== seatId)
                : [...prev, ...tempArr]
        }
        );
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-white p-4 font-sans">

            {/* Header */}
            <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Cinema Hall Booking</h2>
                <p className="text-gray-500 mt-1">Select your preferred seats</p>
            </div>

            {/* Ticket Count Selector */}
            <div className="flex items-center gap-4 mb-8 bg-gray-50 px-6 py-3 rounded-full shadow-sm border border-gray-100">
                <span className="text-gray-700 font-medium">Number of Tickets:</span>
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setTicketCount(Math.max(1, ticketCount - 1))}
                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-white transition-colors text-gray-600 cursor-pointer"
                    >
                        -
                    </button>
                    <span className="w-4 text-center font-bold text-gray-800">{ticketCount}</span>
                    <button
                        onClick={() => setTicketCount(Math.min(10, ticketCount + 1))}
                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-white transition-colors text-gray-600 cursor-pointer"
                    >
                        +
                    </button>
                </div>
            </div>

            {/* Screen */}
            <div className="w-full max-w-2xl mb-8">
                <div className="h-2 bg-gray-300 rounded-t-full w-full mb-2 shadow-sm"></div>
                <p className="text-center text-xs text-gray-400 tracking-widest">SCREEN</p>
            </div>

            {/* Seats Grid */}
            <div className="flex flex-col gap-3 mb-10">
                {rows.map((row) => (
                    <div key={row.id} className="flex items-center gap-6">
                        {/* Row Label */}
                        <span className="w-6 text-gray-500 font-medium text-sm">{row.id}</span>

                        {/* Left Block (1-6) */}
                        <div className="flex gap-2">
                            {seats.slice(0, 6).map((seatNum) => {
                                const seatId = `${row.id}${seatNum}`;
                                const isBooked = bookedSeats.includes(seatId);
                                const isSelected = selectedSeats.includes(seatId);

                                return (
                                    <button
                                        key={seatId}
                                        disabled={isBooked}
                                        onClick={() => handleSelectSeats(row?.id, seatNum)}
                                        className={`
                                            w-8 h-8 rounded-md flex items-center justify-center text-xs font-medium border transition-colors cursor-pointer 
                                            ${getSeatStyle(isSelected ? "selected" : row.type, isBooked, false)}
                                        `}
                                    >
                                        {seatNum}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Right Block (7-12) */}
                        <div className="flex gap-2">
                            {seats.slice(6, 12).map((seatNum) => {
                                const seatId = `${row.id}${seatNum}`;
                                const isBooked = bookedSeats.includes(seatId);
                                const isSelected = selectedSeats.includes(seatId);
                                return (
                                    <button
                                        key={seatId}
                                        disabled={isBooked}
                                        onClick={() => handleSelectSeats(row?.id, seatNum)}
                                        className={`
                                            w-8 h-8 rounded-md flex items-center justify-center text-xs font-medium border transition-colors cursor-pointer
                                            ${getSeatStyle(isSelected ? "selected" : row.type, isBooked, false)}
                                        `}
                                    >
                                        {seatNum}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-4 md:gap-8 justify-center mb-8 text-xs text-gray-600 bg-gray-50 p-3 rounded-lg w-full max-w-2xl">
                <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded border border-blue-300 bg-blue-50"></div>
                    <span>Regular (₹150)</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded border border-purple-300 bg-purple-50"></div>
                    <span>Premium (₹250)</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded border border-yellow-400 bg-yellow-50"></div>
                    <span>VIP (₹350)</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded bg-green-500"></div>
                    <span>Selected</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded bg-gray-500"></div>
                    <span>Booked</span>
                </div>
            </div>

            {/* Booking Summary */}
            <div className="w-full max-w-2xl">
                <div className="bg-gray-50 p-4 rounded-lg mb-4">
                    <h3 className="font-bold text-gray-800 mb-1">Booking Summary</h3>
                    <p className="text-gray-500 text-sm">No seats selected</p>
                </div>

                <button className="w-full py-3 bg-gray-300 text-gray-600 font-bold rounded-lg cursor-not-allowed hover:bg-gray-400 transition-colors">
                    Select Seats to Book
                </button>
            </div>

        </div>
    );
};

export default TicketBooking;
import React, { useEffect, useState } from 'react'

const GridSystem = () => {

    const [grids, setGrids] = useState({});

    const grid = [1, 1, 1, 1, 1, 1, 1, 1, 1]

    const addGrid = (ind) => {
        setGrids(prev => ({ ...prev, [ind]: true }))
    }

    useEffect(() => {
        if (Object.keys(grids)?.length === grid?.length) {
            setInterval(() => {
                console.log("Adsa")
                setGrids(prev => {
                    const keys = Object.keys(prev)
                    if (keys.length > 0) {
                        const newGrids = { ...prev };
                        delete newGrids[keys[keys.length - 1]];
                        return newGrids;
                    }
                })
            }, 1000);
        }
    }, [grids])

    console.log(grids)


    return (
        <div className='size-96 border mx-auto my-10 grid place-items-center grid-cols-3 rounded-md p-4'>
            {
                grid?.map((item, ind) => (
                    <div className={`size-24 border cursor-pointer ${grids[ind] ? "bg-green-700" : ""}`} onClick={() => addGrid(ind)}></div>
                ))
            }
        </div>
    )
}

export default GridSystem;
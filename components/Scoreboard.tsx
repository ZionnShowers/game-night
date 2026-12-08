"use client"

import { useEffect, useState } from "react";

const Scoreboard = () => {
    console.log("Scoreboard rendering");

    // let countP1 = 0;
    // let countP2 = 0;
    const [p1Count, setP1Count] = useState(0);
    const [p2Count, setP2Count] = useState(0);

    const handleP1Click = () => {
        setP1Count(p1Count + 1);
    }

    // const handleP1Reset = () => {
    //     setP1Count(p1Count - p1Count);
    // }


    const handleP2Click = () => {
        setP2Count(p2Count + 1);
    }

    // const handleP2Reset = () => {
    //     setP2Count(p2Count - p2Count);
    // }

    const handleReset = () => {
        setP1Count(p1Count - p1Count);
        setP2Count(p2Count - p2Count);
    }


    useEffect(() => {
        console.log("player one scored");
    }, [p1Count])

       useEffect(() => {
        console.log("player two scored");
    }, [p2Count])

       useEffect(() => {
        console.log("scoreboard mounted");
    }, [])

    return (
        <div className="flex flex-col">
            {/* <p>Count: {count}</p> */}
            <h1 className="p-2 text-[20px] font-semibold flex justify-center">Scoreboard</h1>
            <div className="flex justify-center">

                <div className="p-2">
                    <p>Player 1 Score: {p1Count}</p>
                    <button className="flex justify-center items-center border bg-green-500 hover:bg-green-400 p-1" onClick={handleP1Click}>Add One</button>
                    {/* <button className="border bg-red-500 hover:bg-red-400 p-1" onClick={handleP1Reset}>Reset</button> */}
                </div>
                <div className="p-2">
                    <p>Player 2 Score: {p2Count}</p>
                    <button className="flex justify-center items-center border bg-green-500 hover:bg-green-400 p-1" onClick={handleP2Click}>Add One</button>
                    {/* <button className="border bg-red-500 hover:bg-red-400 p-1" onClick={handleP2Reset}>Reset</button> */}
                </div>
                <button className=" border bg-red-500 hover:bg-red-400 p-1" onClick={handleReset}>Reset</button>
                

            </div>
            
        </div>
    )
}

export default Scoreboard
import { useState } from "react"

export default function Batsman(){
    const [runs, setRuns]= useState(0);
    const [sixes, setSixes]= useState(0);
    const [fours, setFours]= useState(0)

    const handleSingle = () =>{
        const updatedRuns = runs + 1;
        setRuns(updatedRuns);
    }

    const handleFour = () =>{
        const updatedRuns = runs + 4;
        const updatedFours = fours + 1;
        setRuns(updatedRuns);
        setFours(updatedFours);
    }

    const handleSix = () =>{
        const updatedRuns = runs + 6;
        const updatedSixes = sixes + 1;
        setRuns(updatedRuns);
        setSixes(updatedSixes);
    }

    return(
        <div>
            <h3>Player: Bangla Batman</h3>
            <p>Six: {sixes}</p>
            <p>Four: {fours}</p>
            {
                runs>50 && <p>You Score: 50</p>
            }
            <h1>Score: {runs}</h1>
            <button onClick={handleSingle}>Single</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}
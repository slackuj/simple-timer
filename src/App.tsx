import './App.css'
import {useEffect, useState} from "react";

const App = () => {

    const [dateTime, setDateTime] = useState(new Date());


    useEffect(() => {

        const interval = setInterval(() => {

            setDateTime(new Date());
        }, 1000);

        // cleanup
        return () => clearInterval(interval);
    },[]);
    return (
        <>
            <div className="container">
            <div className="header">Current Time</div>
            <div className="content">
                <p>
                    <span>{dateTime.toDateString()}</span>
                    <span className="time">{dateTime.toLocaleTimeString()}</span>
                </p>
            </div>
            </div>
        </>
    );
};

export default App

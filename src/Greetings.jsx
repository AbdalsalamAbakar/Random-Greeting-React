import { useState } from "react";

const Greeting = () => {
    const [randomNumber, setRandomNumber] = useState(Math.floor(Math.random() * 5) + 1);

    const greetings = {
        1: 'Hello',
        2: 'Bonjour',
        3: 'Hola',
        4: 'Guten Tag',
        5: 'Ciao'
    };

    const generateNewGreeting = () => {
        let newNumber;
        
        // The "do...while" loop ensures we get a number different 
        // from the one currently stored in state.
        do {
            newNumber = Math.floor(Math.random() * 5) + 1;
        } while (newNumber === randomNumber);

        setRandomNumber(newNumber);
    };

    return (
        <div className="greeting" style={{ textAlign: 'center', marginTop: '20px' }}>
            <h1>Random Greeting</h1>
            <p>Current Index: {randomNumber}</p>
            <h2 style={{ fontSize: '3rem' }}>{greetings[randomNumber]}</h2>
            
            <button 
                onClick={generateNewGreeting} 
                style={{ padding: '10px 20px', fontSize: '1rem', cursor: 'pointer' }}
            >
                Give me a different greeting!
            </button>
        </div>
    );
}

export default Greeting;
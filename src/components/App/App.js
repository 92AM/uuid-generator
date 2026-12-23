import React, {useState} from "react";
import './App.css';
import {Uuid} from '../Uuid/Uuid'
import {Footer} from '../Footer/Footer'
import {UUID_NIL, UUID_V1, UUID_V4} from "../../utility/UuidConstants";

const TYPES = [
    {type: UUID_V4, label: "V4"},
    {type: UUID_V1, label: "V1"},
    {type: UUID_NIL, label: "Nil"},
];

const App = () => {
    const [selected, setSelected] = useState(UUID_V4);

    return (
        <div className="App">
            <header className="App-header">
                <h1 className="App-title">UUID Generator</h1>
                <p className="App-subtitle">Pick a type, then copy it.</p>
            </header>

            <main className="App-card">
                <div className="App-types" role="group" aria-label="UUID type">
                    {TYPES.map(({type, label}) => (
                        <button
                            key={type}
                            type="button"
                            className={`App-type${selected === type ? ' App-type-active' : ''}`}
                            aria-pressed={selected === type}
                            onClick={() => setSelected(type)}>
                            {label}
                        </button>
                    ))}
                </div>
                <Uuid uuidType={selected}/>
            </main>

            <Footer/>
        </div>
    );
};

export default App;

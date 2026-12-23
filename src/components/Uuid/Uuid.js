import React, {useEffect, useMemo, useRef, useState} from "react";
import './Uuid.css';
import {copyToClipboard, formatUuid, generateUuids} from "../../utility/utils";
import {COUNT_OPTIONS, UUID_NIL, UUID_V1, UUID_V4} from "../../utility/UuidConstants";

const DETAILS = {
    [UUID_V1]: {title: "UUID V1", description: "Based on the current time and this device."},
    [UUID_V4]: {title: "UUID V4", description: "Random. The one most people need."},
    [UUID_NIL]: {title: "Nil UUID", description: "All zeros. Handy as an empty placeholder."},
};

const COPIED_MESSAGE_MS = 2000;

export const Uuid = ({uuidType}) => {
    const [count, setCount] = useState(1);
    const [uppercase, setUppercase] = useState(false);
    const [noHyphens, setNoHyphens] = useState(false);
    // Bumping this is how "Generate new" asks for fresh values.
    const [generation, setGeneration] = useState(0);
    const [copyState, setCopyState] = useState('idle'); // idle | copied | failed
    const timer = useRef(null);

    // Generated once per type/count/generation, so re-renders (e.g. ticking a
    // checkbox) never change the UUID on screen.
    const rawValues = useMemo(
        // eslint-disable-next-line react-hooks/exhaustive-deps
        () => generateUuids(uuidType, count), [uuidType, count, generation]);
    const values = rawValues.map(value => formatUuid(value, {uppercase, noHyphens}));

    const isNil = uuidType === UUID_NIL;
    const isKnown = Boolean(DETAILS[uuidType]);
    const {title, description} = DETAILS[uuidType] || {title: "", description: ""};

    useEffect(() => () => clearTimeout(timer.current), []);
    useEffect(() => setCopyState('idle'), [rawValues, uppercase, noHyphens]);

    const onCopy = () => {
        clearTimeout(timer.current);
        copyToClipboard(values.join('\n'))
            .then(() => setCopyState('copied'))
            .catch(() => setCopyState('failed'))
            .then(() => {
                timer.current = setTimeout(() => setCopyState('idle'), COPIED_MESSAGE_MS);
            });
    };

    const copyLabel = copyState === 'copied' ? 'Copied!' : (values.length > 1 ? 'Copy all' : 'Copy');

    return (
        <section className="Uuid">
            <h2 className="Uuid-header">{title}</h2>
            <p className="Uuid-description">{description}</p>

            <ul className="Uuid-list">
                {values.map((value, index) => (
                    <li key={`${generation}-${index}`} className="Uuid-value" data-testid="uuid-value">{value}</li>
                ))}
            </ul>

            <div className="Uuid-actions">
                {!isNil && isKnown && (
                    <button type="button" className="Button Button-secondary"
                            onClick={() => setGeneration(g => g + 1)}>
                        Generate new
                    </button>
                )}
                <button type="button" className="Button Button-primary" onClick={onCopy} disabled={!isKnown}>
                    {copyLabel}
                </button>
            </div>
            <p className={`Uuid-status${copyState === 'failed' ? ' Uuid-status-error' : ''}`} role="status">
                {copyState === 'copied' && 'Copied to clipboard.'}
                {copyState === 'failed' && 'Could not copy. Please select the text and copy it yourself.'}
            </p>

            {isKnown && (
                <div className="Uuid-options">
                    {!isNil && (
                        <label className="Option">
                            <span>How many?</span>
                            <select value={count} onChange={e => setCount(Number(e.target.value))}>
                                {COUNT_OPTIONS.map(n => <option key={n} value={n}>{n}</option>)}
                            </select>
                        </label>
                    )}
                    <label className="Option Option-check">
                        <input type="checkbox" checked={uppercase} onChange={e => setUppercase(e.target.checked)}/>
                        <span>Uppercase</span>
                    </label>
                    <label className="Option Option-check">
                        <input type="checkbox" checked={noHyphens} onChange={e => setNoHyphens(e.target.checked)}/>
                        <span>No hyphens</span>
                    </label>
                </div>
            )}
        </section>
    );
};

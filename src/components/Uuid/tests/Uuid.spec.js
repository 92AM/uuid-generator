import React from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import {Uuid} from '../Uuid';
import {UUID_NIL, UUID_V1, UUID_V4} from '../../../utility/UuidConstants';

const UUID_REGEX = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;
const NIL = '00000000-0000-0000-0000-000000000000';

const shown = () => screen.getAllByTestId('uuid-value').map(el => el.textContent);

describe('Uuid', () => {
    beforeEach(() => {
        Object.assign(navigator, {clipboard: {writeText: jest.fn(() => Promise.resolve())}});
    });

    it('renders a v1 uuid', () => {
        render(<Uuid uuidType={UUID_V1}/>);
        expect(screen.getByRole('heading', {name: /uuid v1/i})).toBeInTheDocument();
        expect(shown()).toHaveLength(1);
        expect(shown()[0]).toMatch(UUID_REGEX);
    });

    it('renders a v4 uuid', () => {
        render(<Uuid uuidType={UUID_V4}/>);
        expect(screen.getByRole('heading', {name: /uuid v4/i})).toBeInTheDocument();
        expect(shown()[0]).toMatch(UUID_REGEX);
    });

    it('renders the nil uuid without generate or count controls', () => {
        render(<Uuid uuidType={UUID_NIL}/>);
        expect(shown()).toEqual([NIL]);
        expect(screen.queryByRole('button', {name: /generate/i})).not.toBeInTheDocument();
        expect(screen.queryByLabelText(/how many/i)).not.toBeInTheDocument();
    });

    it('renders nothing useful for an unknown type', () => {
        render(<Uuid uuidType="nope"/>);
        expect(screen.queryAllByTestId('uuid-value')).toHaveLength(0);
    });

    it('generates a new uuid when Generate is clicked', () => {
        render(<Uuid uuidType={UUID_V4}/>);
        const before = shown()[0];
        fireEvent.click(screen.getByRole('button', {name: /generate/i}));
        expect(shown()[0]).not.toEqual(before);
    });

    it('keeps the same uuid when an option changes', () => {
        render(<Uuid uuidType={UUID_V4}/>);
        const before = shown()[0];
        fireEvent.click(screen.getByLabelText(/uppercase/i));
        expect(shown()[0]).toEqual(before.toUpperCase());
    });

    it('removes hyphens when asked', () => {
        render(<Uuid uuidType={UUID_V4}/>);
        const before = shown()[0];
        fireEvent.click(screen.getByLabelText(/no hyphens/i));
        expect(shown()[0]).toEqual(before.replace(/-/g, ''));
    });

    it('generates several uuids', () => {
        render(<Uuid uuidType={UUID_V4}/>);
        fireEvent.change(screen.getByLabelText(/how many/i), {target: {value: '5'}});
        expect(shown()).toHaveLength(5);
    });

    it('copies every shown uuid, one per line, and confirms', async () => {
        render(<Uuid uuidType={UUID_V4}/>);
        fireEvent.change(screen.getByLabelText(/how many/i), {target: {value: '5'}});
        const expected = shown().join('\n');

        fireEvent.click(screen.getByRole('button', {name: /copy/i}));

        expect(navigator.clipboard.writeText).toHaveBeenCalledWith(expected);
        expect(await screen.findByRole('button', {name: /copied/i})).toBeInTheDocument();
    });

    it('goes back to "Copy" after generating again', async () => {
        render(<Uuid uuidType={UUID_V4}/>);
        fireEvent.click(screen.getByRole('button', {name: /copy/i}));
        await screen.findByRole('button', {name: /copied/i});

        fireEvent.click(screen.getByRole('button', {name: /generate/i}));

        expect(screen.getByRole('button', {name: /^copy/i})).toBeInTheDocument();
    });

    it('shows a message when copying fails', async () => {
        navigator.clipboard.writeText = jest.fn(() => Promise.reject(new Error('denied')));
        render(<Uuid uuidType={UUID_V4}/>);

        fireEvent.click(screen.getByRole('button', {name: /copy/i}));

        expect(await screen.findByText(/could not copy/i)).toBeInTheDocument();
    });
});

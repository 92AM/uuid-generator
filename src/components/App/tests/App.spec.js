import React from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import App from '../App';

describe('App', () => {
    it('shows the title and starts on UUID V4', () => {
        render(<App/>);
        expect(screen.getByRole('heading', {level: 1, name: /uuid generator/i})).toBeInTheDocument();
        expect(screen.getByRole('heading', {level: 2, name: /uuid v4/i})).toBeInTheDocument();
        expect(screen.getByRole('button', {name: 'V4'})).toHaveAttribute('aria-pressed', 'true');
    });

    it('switches between types', () => {
        render(<App/>);

        fireEvent.click(screen.getByRole('button', {name: 'V1'}));
        expect(screen.getByRole('heading', {level: 2, name: /uuid v1/i})).toBeInTheDocument();
        expect(screen.getByRole('button', {name: 'V1'})).toHaveAttribute('aria-pressed', 'true');
        expect(screen.getByRole('button', {name: 'V4'})).toHaveAttribute('aria-pressed', 'false');

        fireEvent.click(screen.getByRole('button', {name: 'Nil'}));
        expect(screen.getByRole('heading', {level: 2, name: /nil uuid/i})).toBeInTheDocument();
        expect(screen.getByTestId('uuid-value')).toHaveTextContent('00000000-0000-0000-0000-000000000000');
    });

    it('keeps formatting options when the type changes', () => {
        render(<App/>);
        fireEvent.click(screen.getByLabelText(/uppercase/i));

        fireEvent.click(screen.getByRole('button', {name: 'V1'}));

        expect(screen.getByLabelText(/uppercase/i)).toBeChecked();
    });

    it('shows a footer with credits and links', () => {
        render(<App/>);
        const footer = screen.getByRole('contentinfo');

        expect(footer).toHaveTextContent(/made with/i);
        expect(footer).toHaveTextContent(/arka mitra/i);
        expect(footer).toHaveTextContent(/© 2026/);
        expect(screen.getByRole('link', {name: 'Website'})).toHaveAttribute('href', 'https://www.arkamitra.com');
        const source = screen.getByRole('link', {name: 'Source on GitHub'});
        expect(source).toHaveAttribute('href', 'https://github.com/92AM/uuid-generator');
        expect(source).toHaveAttribute('rel', expect.stringContaining('noopener'));
    });
});

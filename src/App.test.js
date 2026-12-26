// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders PylintPakora title', () => {
    render(<App />);
    const titleElement = screen.getByText(/PylintPakora/i);
    expect(titleElement).toBeInTheDocument();
});

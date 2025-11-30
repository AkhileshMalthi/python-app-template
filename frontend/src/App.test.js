import { render, screen } from '@testing-library/react';
import App from './App';

test('renders app header', () => {
  render(<App />);
  const headerElement = screen.getByText(/Python Web App Template/i);
  expect(headerElement).toBeInTheDocument();
});

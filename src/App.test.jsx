import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('App', () => {
  test('adds a user to the list', () => {
    render(<App />);

    userEvent.type(screen.getByLabelText(/username/i), 'Alice');
    userEvent.type(screen.getByLabelText(/age/i), '20');
    userEvent.click(screen.getByRole('button', { name: /add user/i }));

    expect(screen.getByText('Alice (20 years old)')).toBeInTheDocument();
  });

  test('shows validation modal for empty input', () => {
    render(<App />);

    userEvent.click(screen.getByRole('button', { name: /add user/i }));

    expect(screen.getByText(/некорректный ввод/i)).toBeInTheDocument();
    expect(
      screen.getByText(/введите имя и возраст/i)
    ).toBeInTheDocument();
  });

  test('deletes a user after confirmation', () => {
    render(<App />);

    userEvent.type(screen.getByLabelText(/username/i), 'Bob');
    userEvent.type(screen.getByLabelText(/age/i), '31');
    userEvent.click(screen.getByRole('button', { name: /add user/i }));

    userEvent.click(screen.getByRole('button', { name: /delete/i }));
    userEvent.click(screen.getByRole('button', { name: /удалить/i }));

    expect(screen.queryByText('Bob (31 years old)')).not.toBeInTheDocument();
  });
});

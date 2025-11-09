import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import App from '../App';
import userEvent from '@testing-library/user-event';

describe.skip('Routing', () => {
  test('renders Home page by default', async () => {
    const getLink = (text) => screen.getByText(text);

    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    );

    const element = screen.getByText(/Memes/i);
    expect(element).toBeInTheDocument();

    await userEvent.click(getLink(/about/i));
    expect(screen.getByTestId('about-page-title')).toBeInTheDocument();

    await userEvent.click(screen.getByTestId('profile-link'));
    expect(screen.getByTestId('profile-page-title')).toBeInTheDocument();

    await userEvent.click(getLink(/Slider/i));
    expect(screen.getByTestId('images-page-title')).toBeInTheDocument();
  });
});

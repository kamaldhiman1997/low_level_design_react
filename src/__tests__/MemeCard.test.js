import { render, screen } from '@testing-library/react';
import MemeBox from '../components/MemeBox';
import MockMeme from '../mocks/memeCard.json';
describe.skip('MemeCard', () => {
  test('Check Meme Card rendering with props ', () => {
    render(<MemeBox meme={MockMeme} />);
    expect(screen.getByText(`Well it's late anyways`)).toBeInTheDocument();
  });
});

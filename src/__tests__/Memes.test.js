import { screen } from '@testing-library/react';
import '@testing-library/jest-dom';

describe.skip('Rendering test Memes page', () => {
  test('Loaded Memes', () => {
    const heading = screen.getByText('Memes');
    expect(heading).toBeInTheDocument();
  });
  //   test('Check header is rendered with all links', () => {
  //     render(<Header />);
  //     const allLinks = screen.getAllByRole('listitem');
  //     expect(allLinks.length).toBe(4);
  //   });
  // it('Check Meme Card rendering with props ', () => {
  // })
});

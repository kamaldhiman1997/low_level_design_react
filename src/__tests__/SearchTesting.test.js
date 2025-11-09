import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import Pagination from '../Pages/Pagination';
import products from './../mocks/producst.json';
import searchedProducts from './../mocks/searchedProducts.json';

it('Check if search is rendering', async () => {
  global.fetch = jest.fn((url) => {
    return Promise.resolve({
      json: () => {
        return Promise.resolve(
          url.includes('search') ? searchedProducts : products,
        );
      },
    });
  });
  render(<Pagination />);
  await waitFor(() => {
    expect(
      screen.getByText('Essence Mascara Lash Princess'),
    ).toBeInTheDocument();
  });
  expect(screen.getByTestId('search-input')).toBeInTheDocument();
  const searchInput = screen.getByTestId('search-input');
  fireEvent.change(searchInput, { target: { value: 'Iphone' } });
  await waitFor(() => {
    const allProducts = screen.getAllByTestId('product-item');
    expect(allProducts.length).toBe(8);
  });
});

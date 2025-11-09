export const fetchProducts = async ({ skip, search = false }) => {
  try {
    const response = await fetch(
      `https://dummyjson.com/products${
        search ? '/search' : ''
      }?limit=10&skip=${skip}&select=title,price,thumbnail${
        search ? `&q=${encodeURIComponent(search)}` : ''
      }`,
    );

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching products:', error);
  }
};

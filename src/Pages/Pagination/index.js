import React, { useEffect, useState } from 'react';
import useFetch from '../../services/useFetch';
import { fetchProducts } from '../../services/products';

export default function Pagination() {
  const [search, setSearch] = useState('');

  const {
    refetch,
    loading,
    error,
    data: products,
  } = useFetch({ fn: fetchProducts, args: { skip: 0, search: search } });

  const totalPages = products?.total ? Math.ceil(products?.total / 5) : 0;
  const [currentPage, setCurrentPage] = useState(1);
  const handlePageChange = (page) => {
    setCurrentPage(page);
    refetch({ skip: (page - 1) * 5, search: search });
  };

  useEffect(() => {
    if (search.trim() !== '') {
      const timeoutId = setTimeout(() => {
        refetch({ skip: 0, search: search });
        setCurrentPage(1);
      }, 400);
      return () => clearTimeout(timeoutId);
    } else {
      refetch({ skip: 0 });
      setCurrentPage(1);
    }
  }, [search]);

  return (
    <div className="flex flex-col justify-center items-center overflow-x-auto">
      <h1 className="text-3xl font-bold" data-testid="pagination-page-title">
        Pagination
      </h1>
      <input
        type="text"
        placeholder="search"
        value={search}
        name="search"
        data-testid="search-input"
        className="border border-slate-400 w-fit px-4 py-2 m-2 rounded-md"
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        products && (
          <>
            {' '}
            <table className="table-auto w-1/2 border-collapse border border-slate-400">
              <thead className="bg-slate-700">
                <tr>
                  <th className="sticky top-0 px-4 z-10 py-2 text-sm font-medium text-center text-white">
                    Image
                  </th>
                  <th className="sticky top-0 px-4 z-10 py-2 text-sm font-medium text-center text-white">
                    Product
                  </th>
                  <th className="sticky top-0 px-4 z-10 py-2 text-sm font-medium text-center text-white">
                    Price
                  </th>
                </tr>
              </thead>
            </table>
            <div className="max-h-96 overflow-y-auto">
              <table className="table-auto w-full border-collapse border border-slate-400">
                <tbody>
                  {products.products.map((p) => (
                    <tr
                      key={p.id}
                      className="border-b"
                      data-testid="product-item"
                    >
                      <td className="px-4 py-2 text-center">
                        <img className="w-20 h-20" src={p.thumbnail} alt="" />
                      </td>
                      <td className="px-4 py-2 text-center">{p.title}</td>
                      <td className="px-4 py-2 text-center">{p.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex gap-4">
              {currentPage > 1 && (
                <button
                  className="btn btn-primary"
                  onClick={() => handlePageChange(currentPage - 1)}
                >
                  &laquo; Previous
                </button>
              )}
              {products?.total &&
                products?.total > 10 &&
                new Array(3).fill('').map(
                  (btn, index) =>
                    index + (currentPage - 1) !== 0 && (
                      <button
                        key={index + 'button'}
                        className={`${
                          currentPage == index + (currentPage - 1) &&
                          'active btn-primary text-green-600'
                        }`}
                        onClick={() =>
                          handlePageChange(index + (currentPage - 1))
                        }
                      >
                        {index + (currentPage - 1)}
                      </button>
                    ),
                )}
              {currentPage < totalPages && (
                <button
                  className="btn btn-primary"
                  onClick={() => handlePageChange(currentPage + 1)}
                >
                  Next &raquo;
                </button>
              )}
            </div>
          </>
        )
      )}
    </div>
  );
}

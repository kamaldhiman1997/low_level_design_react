import React, { useEffect } from 'react';

export default function useFetch({ fn, autoFetch = true, args }) {
  const [error, setError] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [data, setData] = React.useState(null);

  const fetchData = (innerArgs) => {
    try {
      setLoading(true);
      setError(null);
      fn(innerArgs)
        .then((res) => {
          setData(res);
        })
        .catch((e) => {
          setError(e?.message || e?.toString() || 'Something went wrong');
        })
        .finally(() => {
          setLoading(false);
        });
    } catch (e) {
      setError(e?.message || e?.toString() || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (autoFetch) {
      fetchData(args);
    }
  }, []);

  return {
    error,
    loading,
    data,
    refetch: fetchData,
  };
}

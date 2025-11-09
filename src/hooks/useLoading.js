import { useState, useEffect } from 'react';

export const useLoading = (initialState = true) => {
  const [loading, setLoading] = useState(initialState);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return { loading, setLoading };
};

export default useLoading;
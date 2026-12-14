import { useState, useEffect } from 'react';

// Încarcă răspunsul unui URL și reîncarcă datele când adresa se modifică.
export function useFetch(url) {
  const [data, setData] = useState(null);
  useEffect(() => {
    fetch(url)
      .then((response) => response.json())
      .then((json) => {
        setData(json);
      });
  }, [url]);

  return data;
}

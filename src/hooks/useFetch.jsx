import { useEffect, useState } from "react";

export const useFetch = (url) => {
  const [data, setData] = useState(null);

  const [config, setConfig] = useState(null);
  const [method, setMethod] = useState(null);
  const [callFetch, setCallFetch] = useState(false);

  const httpConfig = (data, method) => {
    if (method === "POST") {
      setConfig({
        method,
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify(data),
      });
    }
  };

  useEffect(() => {
    async function fecthData() {
      const res = await fetch(url);
      const json = await res.json();
      setData(json);
    }
    fecthData();
  }, [url, callFetch]);

  useEffect(() => {
    async function httpRequest() {
      if (method === "POST") {
        let fetchOptions = [url, config];
        const res = await fetch(...fetchOptions);
        const json = res.json();
        setCallFetch(json);
      }
    }
    httpRequest();
  }, [config]);

  return { data };
};

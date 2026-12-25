import { useEffect, useState } from 'react';
import { api } from '../api';

// Fetches again whenever the path or version changes; ignores out-of-date replies.
export default function useData(path, version) {
  const [state, setState] = useState({ loading: true });
  useEffect(() => {
    let current = true;
    setState((s) => ({ ...s, loading: true }));
    api(path)
      .then((data) => current && setState({ data }))
      .catch((e) => current && setState({ error: e.message }));
    return () => { current = false; };
  }, [path, version]);
  return state;
}

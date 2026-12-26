import { useEffect, useState } from "react";
import { getPublicEvents } from "../api/events";

export function usePublicEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    getPublicEvents().then((items) => { if (active) setEvents(items); })
      .catch((e) => { if (active) setError(e.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  return { events, loading, error };
}

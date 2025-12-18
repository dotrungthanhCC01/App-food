import { useEffect, useState } from "react";
import UserSession from "./userSession";

const useUserId = () => {
  const [userId, setUserId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      const id = await UserSession.getUserId();
      setUserId(id);
      setLoading(false);
    };
    loadUser();
  }, []);

  return { userId, loading };
};

export default useUserId;

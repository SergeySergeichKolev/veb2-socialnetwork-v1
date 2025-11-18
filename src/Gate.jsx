import { useState, useEffect } from "react";
import { supabase } from "./supabase";

export default function Gate({ onSession }) {
  const [session, setSession] = useState(undefined);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let stop = () => {};
    async function start() {
      const { data } = await supabase.auth.getSession();
      onSession(data.session); //отпр в app
      setLoading(false);
      setSession(data.session);

      const { data: sub } = await supabase.auth.onAuthStateChange(
        (event, newSession) => {
          onSession(newSession); //отпр в app
          setSession(newSession);
        }
      );
      stop = () => sub.subscription.unsubscribe();
    }
    start();
    return () => stop();
  }, []);

  //
  useEffect(() => {
    async function createProfileNote() {
      await supabase.from("Accounts").upsert({
        id: session.user.id,
        email: session.user.email,
      });
    }

    if (session?.user) createProfileNote();
  }, [session]);

  if (loading) return <div>загрузка...</div>;
  return null;
}

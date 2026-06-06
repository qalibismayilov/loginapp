import { useRouter } from "expo-router";
import { useEffect } from "react";

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    // app açılan kimi loginə göndəririk
    router.replace("/(auth)/login");
  }, []);

  return null;
}
import { api } from "@/api/axios";
import { Card, CardContent } from "@/components/ui/card";
import { useUser } from "@clerk/react";
import { Loader } from "lucide-react";
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router";

const AuthCallback = () => {
  const navigate = useNavigate();
  const { isLoaded, user } = useUser();
  const syncAttempted = useRef(false);

  useEffect(() => {
    const syncUser = async () => {
      // Wait for Clerk to load, ensure a user exists, and prevent duplicate calls
      if (!isLoaded || !user || syncAttempted.current) return;

      syncAttempted.current = true;

      try {
        await api.post("/auth/callback", {
          id: user.id,
          fullName:
            user.fullName ||
            user.username ||
            user.primaryEmailAddress?.emailAddress?.split("@")[0] ||
            "User",
          imageUrl: user.imageUrl,
        });
      } catch (error) {
        console.log("Error in sync user", error);
      } finally {
        navigate("/");
      }
    };

    syncUser();
  }, [isLoaded, user, navigate]);

  return (
    <div className="h-screen w-full bg-black flex items-center justify-center">
      <Card className="w-[90%] max-w-md bg-zinc-900 border-zinc-800">
        <CardContent className="flex flex-col items-center gap-4 pt-6">
          <Loader className="size-8 text-emerald-500 animate-spin" />
          <h3 className="text-zinc-400 text-xl font-bold">Logging you in</h3>
          <p className="text-zinc-400 text-sm">Redirecting...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default AuthCallback;

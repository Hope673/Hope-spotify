import { api } from "@/api/axios";
import { useAuth } from "@clerk/react";
import { useEffect, useState } from "react";
import { Loader } from "lucide-react";
import { useAuthStore } from "@/store/auth";
import { useChatStore } from "@/store/chat";

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const { getToken, isLoaded, isSignedIn, userId } = useAuth();
  const { checkAdminStatus, reset } = useAuthStore();
  const { initSocket, disconnectSocket } = useChatStore();
  const [isInterceptorReady, setIsInterceptorReady] = useState(false);

  // 1. Register the interceptor first and flag when it's ready
  useEffect(() => {
    const interceptorId = api.interceptors.request.use(
      async (config) => {
        try {
          const token = await getToken();
          if (token) {
            config.headers.Authorization = `Bearer ${token}`;
          } else {
            delete config.headers.Authorization;
          }
        } catch (err) {
          console.error("Failed to attach Clerk token:", err);
        }
        return config;
      },
      (error) => Promise.reject(error),
    );

    setIsInterceptorReady(true);

    return () => {
      api.interceptors.request.eject(interceptorId);
    };
  }, [getToken]);

  // 2. Check admin status & init socket only AFTER interceptor is ready
  useEffect(() => {
    if (!isLoaded || !isInterceptorReady) return;

    if (isSignedIn) {
      checkAdminStatus();
      if (userId) initSocket(userId);
    } else {
      reset?.();
      disconnectSocket();
    }

    return () => {
      disconnectSocket();
    };
  }, [
    isLoaded,
    isInterceptorReady,
    isSignedIn,
    userId,
    checkAdminStatus,
    reset,
    initSocket,
    disconnectSocket,
  ]);

  if (!isLoaded || !isInterceptorReady) {
    return (
      <div className="h-screen w-full flex items-center justify-center">
        <Loader className="size-8 text-emerald-300 animate-spin" />
      </div>
    );
  }

  return <>{children}</>;
};

export default AuthProvider;

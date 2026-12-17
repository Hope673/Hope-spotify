//import { useSignIn } from "@clerk/react";
import { useSignIn } from "@clerk/react/legacy";
import { Button } from "./ui/button";

const SignInButton = () => {
  const { isLoaded, signIn } = useSignIn();

  if (!isLoaded) return null;

  const signInWithGoogle = () => {
    signIn.authenticateWithRedirect({
      strategy: "oauth_google",
      redirectUrl: "/sso-callback",
      redirectUrlComplete: "/auth-callback",
    });
  };
  return (
    <Button
      onClick={signInWithGoogle}
      variant={"secondary"}
      className="w-full text-white border-zinc-100 h-10"
    ></Button>
  );
};

export default SignInButton;

import { useAuthStore } from "@/store/auth";
import { Show, SignInButton, UserButton } from "@clerk/react";
import { cn } from "@/lib/utils";
import { LayoutDashboardIcon } from "lucide-react";
import { Link } from "react-router";
import { buttonVariants } from "./ui/button";
//import SignInButton from "./SignInButton";

const Navbar = () => {
  const { isAdmin } = useAuthStore();

  return (
    <div className="flex items-center justify-between p-4 sticky top-0 bg-zinc-500/75 backdrop-blur-md z-10">
      <div className="flex gap-2 items-center">
        <img src="/spotify.png" className="size-8" alt="spotify-logo" />
        Spotify
      </div>

      <div className="flex items-center gap-4 text-white">
        {isAdmin && (
          <Link
            to="/admin"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "bg-zinc-900 border-zinc-700 text-white hover:bg-zinc-800 hover:text-white",
            )}
          >
            <LayoutDashboardIcon className="size-4 mr-2" />
            Admin Dashboard
          </Link>
        )}

        <Show when="signed-out">
          <SignInButton
            mode="modal"
            forceRedirectUrl="/auth-callback"
            signUpForceRedirectUrl="/auth-callback"
          />
        </Show>

        <Show when="signed-in">
          {/* <SignOutButton /> */}
          <UserButton />
        </Show>
      </div>
    </div>
  );
};

export default Navbar;

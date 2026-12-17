import { ScrollArea } from "@/components/ui/scroll-area";
import { useChatStore } from "@/store/chat";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Show, useUser } from "@clerk/react";
import { HeadphonesIcon, Music, Users } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router";

const FriendsActivity = () => {
  const { users, fetchUsers, onlineUsers, usersActivities } = useChatStore();
  const { user, isLoaded } = useUser();

  useEffect(() => {
    if (isLoaded && user) {
      fetchUsers();
    }
  }, [fetchUsers, isLoaded, user]);

  return (
    <div className="h-full bg-zinc-900 rounded-lg flex flex-col">
      <div className="p-4 flex justify-between items-center border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <Users className="size-5 shrink-0" />
          <h2 className="font-semibold">What they&apos;re listening to</h2>
        </div>
      </div>

      <Show when="signed-out">
        <LoginPrompt />
      </Show>

      <Show when="signed-in">
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-4">
            {users.map((friend) => {
              const activity = usersActivities.get(friend.clerkId);
              const isPlaying = Boolean(activity && activity !== "Idle");

              return (
                <div
                  className="cursor-pointer hover:bg-zinc-800/50 p-3 rounded-md transition-colors group"
                  key={friend._id}
                >
                  <div className="flex items-start gap-3">
                    <div className="relative">
                      <Avatar className="size-10 border border-zinc-800">
                        <AvatarImage
                          src={friend.imageUrl}
                          alt={friend.fullName}
                        />
                        <AvatarFallback>
                          {friend.fullName?.[0] ?? "?"}
                        </AvatarFallback>
                      </Avatar>

                      <div
                        className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-zinc-900 ${
                          onlineUsers.has(friend.clerkId)
                            ? "bg-green-500"
                            : "bg-zinc-500"
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm text-white">
                          {friend.fullName}
                        </span>
                        {isPlaying && (
                          <Music className="size-3.5 text-emerald-400 shrink-0" />
                        )}
                      </div>

                      {isPlaying && activity ? (
                        <div className="mt-1">
                          <div className="mt-1 text-sm text-white font-medium truncate">
                            {activity.replace("Playing ", "").split(" by ")[0]}
                          </div>
                          <div className="text-sm text-zinc-400 truncate">
                            {activity.split(" by ")[1]}
                          </div>
                        </div>
                      ) : (
                        <div className="mt-1 text-sm text-zinc-400">Idle</div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <>
            <Link to="/chat">
              <p className="bg-green-400 hover:bg-green-500 border p-2 mt-2 rounded-md font-bond text-black flex items-center justify-center w-1/2">
                Start chating
              </p>
            </Link>
          </>
        </ScrollArea>
      </Show>
    </div>
  );
};

const LoginPrompt = () => (
  <div className="h-full flex flex-col items-center justify-center p-6 text-center space-y-4">
    <div className="relative">
      <div
        className="absolute -inset-1 bg-linear-to-r from-emerald-500 to-sky-500 rounded-full blur-lg
       opacity-75 animate-pulse"
        aria-hidden="true"
      />
      <div className="relative bg-zinc-900 rounded-full p-4">
        <HeadphonesIcon className="size-8 text-emerald-400" />
      </div>
    </div>

    <div className="space-y-2 max-w-[250px]">
      <h3 className="text-lg font-semibold text-white">
        See What Friends Are Playing
      </h3>
      <p className="text-sm text-zinc-400">
        Login to discover what music your friends are enjoying right now
      </p>
    </div>
  </div>
);

export default FriendsActivity;

import { buttonVariants } from "@/components/ui/button";
import PlayListSkeleton from "@/skeletons/PlayListSkeleton";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Show } from "@clerk/react";
import { cn } from "@/lib/utils";
import { Home, Library, MessageCircle } from "lucide-react";
import { Link } from "react-router";
import { useMusicStore } from "../../store/music";
import { useEffect } from "react";

const LeftSidebar = () => {
  const { albums, fetchAlbums, isLoading } = useMusicStore();

  useEffect(() => {
    fetchAlbums();
  }, [fetchAlbums]);

  return (
    <div className="h-full flex flex-col gap-2">
      {/* Navigation section */}
      <div className="rounded-lg bg-zinc-900 p-2 md:p-4">
        <div className="space-y-2">
          <Link
            to="/"
            className={cn(
              buttonVariants({
                variant: "ghost",
                className:
                  "w-full justify-center md:justify-start bg-green-400 hover:bg-green-400  text-black hover:font-bold  px-2 md:px-4",
              }),
            )}
          >
            <Home className="size-5 shrink-0 md:mr-2" />
            <span className="hidden md:inline">Home</span>
          </Link>

          <Show when="signed-in">
            <Link
              to="/chat"
              className={cn(
                buttonVariants({
                  variant: "ghost",
                  className:
                    "w-full justify-center md:justify-start  bg-green-400 hover:bg-green-400 text-black hover:font-bold px-2 md:px-4",
                }),
              )}
            >
              <MessageCircle className="size-5 shrink-0 md:mr-2" />
              <span className="hidden md:inline">Messages</span>
            </Link>
          </Show>
        </div>
      </div>

      {/* Library section */}
      <div className="flex-1 flex flex-col min-h-0 rounded-lg bg-zinc-900 p-2 md:p-4 mb-4">
        <div className="flex items-center justify-center md:justify-start mb-4 text-black bg-green-400 hover:bg-green-500 rounded-lg px-2 py-3">
          <Library className="size-5 shrink-0 md:mr-2" />
          <span className="hidden md:inline font-medium">Playlists</span>
        </div>

        <ScrollArea className="flex-1 min-h-0">
          <div className="space-y-2">
            {isLoading ? (
              <PlayListSkeleton />
            ) : (
              albums.map((album) => (
                <Link
                  to={`/albums/${album._id}`}
                  key={album._id}
                  className="p-1.5 md:p-2 hover:bg-zinc-800 rounded-md flex items-center justify-center md:justify-start gap-3 group cursor-pointer"
                >
                  <img
                    src={album.imageUrl}
                    alt={album.title}
                    className="size-10 md:size-12 rounded-md shrink-0 object-cover"
                  />
                  <div className="flex-1 min-w-0 hidden md:block">
                    <p className="font-medium truncate">{album.title}</p>
                    <p className="text-sm text-zinc-400 truncate">
                      Album • {album.artist}
                    </p>
                  </div>
                </Link>
              ))
            )}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
};

export default LeftSidebar;

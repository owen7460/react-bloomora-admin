import { useEffect, useState } from "react";
import { getNotesSummary } from "@/apis/notes";
import type { Note } from "@/types/notes";
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";
import { Spinner } from "@/components/ui/spinner";
import { FilePenLine } from "lucide-react";

function ShimmerCard() {
  return (
    <div className="grid h-full w-full place-items-center">
      <Marker role="status">
        <MarkerIcon>
          <Spinner />
        </MarkerIcon>
        <MarkerContent className="shimmer">Loading...</MarkerContent>
      </Marker>
    </div>
  );
}

export default function NotesSummaryCard() {
  const [notesSummary, setNotesSummary] = useState<Note[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadNotesSummary() {
      setLoading(true);
      setError(null);
      setNotesSummary(null);

      try {
        const res = await getNotesSummary(2);
        if (res.code !== 200) {
          throw new Error(`fetch notes summary failed: ${res.message}`);
        }
        if (!ignore) {
          setNotesSummary(res.data);
        }
      } catch (error) {
        if (!ignore) {
          setError(error instanceof Error ? error.message : String(error));
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }
    loadNotesSummary();

    return () => {
      ignore = true;
    };
  }, []);

  if (loading) {
    return (
      <div className="bg-white/25 backdrop-blur-sm border border-white/30 shadow-lg rounded-lg p-8">
        <h2 className="text-2xl font-bold text-primary">Notes</h2>
        <ShimmerCard />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white/25 backdrop-blur-sm border border-white/30 shadow-lg rounded-lg p-8">
        <h2 className="text-2xl font-bold text-primary">Notes</h2>
        <p className="text-lg pt-4">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="bg-white/50 backdrop-blur-md border border-white/30 shadow-2xl rounded-lg p-8">
      <div className="flex items-center gap-2 mb-1">
        <h2 className="text-2xl font-bold text-primary">Notes</h2>
        <FilePenLine className="text-primary h-5 w-5 stroke-1 self-center" />
      </div>
      <ul className="space-y-4 mt-4">
        {notesSummary?.map((item, index) => (
          <li key={item.id}>
            <p className="text-sm text-primary">{item.title}</p>
            <p className="text-sm text-zinc-600">{item.content}</p>
            {index !== notesSummary.length - 1 && (
              <hr className="mt-8 w-1/3 border-black/10 " />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

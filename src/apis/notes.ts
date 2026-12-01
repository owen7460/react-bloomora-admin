import http from "@/apis/client";
import type { GetNotesResponse } from "@/types/notes";

const getNotes = async (): Promise<GetNotesResponse> => {
  const res = await http.get<GetNotesResponse>(`/notes`);
  return res.data;
};

const getNotesSummary = async (limit: number): Promise<GetNotesResponse> => {
  const res = await http.get<GetNotesResponse>(`/notes/summary?limit=${limit}`);
  return res.data;
};

export { getNotes, getNotesSummary };

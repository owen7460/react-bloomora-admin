import http from "@/apis/client";
import type { GetNewsResponse } from "@/types/news";

const getNews = async (): Promise<GetNewsResponse> => {
  const res = await http.get<GetNewsResponse>(`/news/flowers`);
  return res.data;
};

export { getNews };

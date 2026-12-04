interface News {
  id: number;
  title: string;
  url: string;
  content: string;
  published_date: string;
}

interface GetNewsResponse {
  code: number;
  message: string;
  data: News[];
}

export type { News, GetNewsResponse };

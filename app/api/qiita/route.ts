import { QiitaResponse } from "@/domain/Article";
import axios from "axios";

const fetchQiitaItems = async () => {
  const response = await axios.get<QiitaResponse[]>(
    "https://qiita.com/api/v2/items?query=user:Sicut_study&per_page=20",
    {
      headers: {
        Authorization: `Bearer ${process.env.QIITA_API_KEY}`,
      },
    },
  );
  return response.data;
};

export async function GET() {
  const items = await fetchQiitaItems();
  return Response.json(items);
}

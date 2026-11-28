import { getStockHealthRate } from "@/apis/products";
import { useEffect, useState } from "react";

export default function StockHealthRateCard() {
  const [stockHealthRate, setStockHealthRate] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;
    async function loadStockHealthRate() {
      setLoading(true);
      setError(null);
      setStockHealthRate(null);

      try {
        const res = await getStockHealthRate();
        if (res.code !== 200) {
          throw new Error(`fetch stock health rate failed: ${res.message}`);
        }
        if (!ignore) {
          setStockHealthRate(res.data);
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
    loadStockHealthRate();

    return () => {
      ignore = true;
    };
  }, []);

  if (loading) {
    return (
      <div className="bg-white/25 h-full backdrop-blur-sm border border-white/30 shadow-lg rounded-lg p-8">
        <h2 className="text-2xl font-bold text-primary">Stock Health Rate</h2>
        <p className="text-6xl pt-4">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white/25 backdrop-blur-sm border border-white/30 shadow-lg rounded-lg p-8">
        <h2 className="text-2xl font-bold text-primary">Stock Health Rate</h2>
        <p className="text-6xl pt-4">Error: {error}</p>
      </div>
    );
  }
  return (
    <div className="bg-white/25 backdrop-blur-sm border border-white/30 shadow-lg rounded-lg p-8">
      <h2 className="text-2xl font-bold text-primary">Stock Health Rate</h2>
      <p className="text-6xl text-green-600 pt-4">
        {stockHealthRate != null
          ? `${(stockHealthRate * 100).toFixed(0)}%`
          : "-"}
      </p>
      <p className="text-sm text-zinc-600 pt-2">
        The health rate of the stock.
      </p>
      <hr className="mt-8 w-1/3 border-black/10 " />
    </div>
  );
}

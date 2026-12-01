import { getLowestStockItem } from "@/apis/products";
import { useEffect, useState } from "react";
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";
import { Spinner } from "@/components/ui/spinner";
import type { Product } from "@/types/products";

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

export default function LowestStockItemsCard() {
  const [lowestStockItems, setLowestStockItems] = useState<Product[] | null>(
    null,
  );
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadLowestStockItem() {
      setLoading(true);
      setError(null);
      setLowestStockItems(null);

      try {
        const res = await getLowestStockItem(2);
        if (res.code !== 200) {
          throw new Error(`fetch lowest stock items failed: ${res.message}`);
        }
        if (!ignore) {
          setLowestStockItems(res.data);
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
    loadLowestStockItem();

    return () => {
      ignore = true;
    };
  }, []);

  if (loading) {
    return (
      <div className="bg-white/25 backdrop-blur-sm border border-white/30 shadow-lg rounded-lg p-8">
        <h2 className="text-2xl font-bold text-primary">Lowest Stock Items</h2>
        <ShimmerCard />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white/25 backdrop-blur-sm border border-white/30 shadow-lg rounded-lg p-8">
        <h2 className="text-2xl font-bold text-primary">Lowest Stock Items</h2>
        <p className="text-lg pt-4">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="bg-white/25 backdrop-blur-sm border border-white/30 shadow-lg rounded-lg p-8">
      <h2 className="text-2xl font-bold text-primary">Lowest Stock Items</h2>
      <ul className="space-y-4 mt-4">
        {lowestStockItems?.map((item, index) => (
          <li key={item.id}>
            <p className="text-sm text-primary">{item.name}</p>
            <div className="flex flex-row justify-between gap-2">
              <p className="text-sm text-zinc-600">Stock Quantity:</p>
              <p className="text-sm text-zinc-600">{item.stock_quantity}</p>
            </div>
            <div className="flex flex-row justify-between gap-2">
              <p className="text-sm text-zinc-600">Low Stock Threshold:</p>
              <p className="text-sm text-zinc-600 tabular-nums text-right">
                {item.low_stock_threshold}
              </p>
            </div>
            {index !== lowestStockItems.length - 1 && (
              <hr className="mt-8 w-1/3 border-black/10 " />
            )}
          </li>
        ))}
      </ul>
      <p className="text-sm text-zinc-600 pt-2">
        The lowest stock items in the inventory.
      </p>
    </div>
  );
}

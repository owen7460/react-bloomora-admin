import { useEffect, useState } from "react";
import { getInventoryValue } from "@/apis/products";
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";
import { Spinner } from "@/components/ui/spinner";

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

export default function InventoryValueCard() {
  const [inventoryValue, setInventoryValue] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadInventoryValue() {
      setLoading(true);
      setError(null);
      setInventoryValue(null);

      try {
        const res = await getInventoryValue();
        if (res.code !== 200) {
          throw new Error(`fetch inventory value failed: ${res.message}`);
        }
        if (!ignore) {
          setInventoryValue(res.data);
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
    loadInventoryValue();

    return () => {
      ignore = true;
    };
  }, []);

  if (loading) {
    return (
      <div className="bg-white/25 backdrop-blur-sm border border-white/30 shadow-lg rounded-lg p-8">
        <h2 className="text-2xl font-bold text-primary">Inventory Value</h2>
        <ShimmerCard />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white/25 backdrop-blur-sm border border-white/30 shadow-lg rounded-lg p-8">
        <h2 className="text-2xl font-bold text-primary">Inventory Value</h2>
        <p className="text-lg pt-4">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="@container bg-white/25 backdrop-blur-sm border border-white/30 shadow-lg rounded-lg p-8">
      <h2 className="text-2xl font-bold text-primary">Inventory Value</h2>
      <p className="text-[clamp(1.75rem,17cqi,3.75rem)] leading-none tabular-nums whitespace-nowrap text-green-600 pt-4">
        {inventoryValue?.toLocaleString("en-CA", {
          style: "currency",
          currency: "CAD",
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
        })}
      </p>
      <p className="text-sm text-zinc-600 pt-2">The value of the inventory.</p>
      <hr className="mt-8 w-1/3 border-black/10 " />
      <p className="text-sm text-zinc-600 pt-2">
        The value of the inventory is calculated based on the cost price of the
        products in the inventory.
      </p>
    </div>
  );
}

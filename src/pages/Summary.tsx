import AgentSuggestionCard from "@/components/AgentSuggestionCard";
import AnnouncementCard from "@/components/AnnouncementCard";
import LowStockCard from "@/components/LowStockCard";
import UpcomingEventsCard from "@/components/UpcomingEventsCard";
import { useAppSelector } from "@/store/hooks";
import TotalStockCard from "@/components/Dashboard/TotalStockCard";
import AINewsSearchCard from "@/components/Dashboard/AINewsSearchCard";
import UpcomingDeliveriesCard from "@/components/Dashboard/UpcomingDeliveriesCard";
import StockHealthRateCard from "@/components/Dashboard/StockHealthRateCard";
import LowestStockItemsCard from "@/components/Dashboard/LowestStockItemsCard";
import NotesSummaryCard from "@/components/Dashboard/NotesSummaryCard";
import InventoryValueCard from "@/components/Dashboard/InventoryValueCard";

export default function Summary() {
  const email = useAppSelector((state) => state.auth.email);
  return (
    <div className="w-full">
      <div className="p-8 space-y-4">
        <h1 className=" text-left text-4xl font-bold text-primary">
          Welcome, admin -- {email || "."}
        </h1>
        <p className="text-sm text-white">
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>
      <div className="max-w-[1920px] px-8 grid grid-cols-5 gap-8">
        <TotalStockCard />
        <UpcomingDeliveriesCard />
        <StockHealthRateCard />
        <AnnouncementCard className="row-span-2" />
        <LowStockCard className="row-span-2" />
        <LowestStockItemsCard />
        <NotesSummaryCard />
        <InventoryValueCard />
        <AINewsSearchCard className="col-span-2 row-span-2" />
        <AgentSuggestionCard className="col-span-2 row-span-2" />
        <UpcomingEventsCard className="row-span-2" />
      </div>
    </div>
  );
}

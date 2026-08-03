import { useQuery } from "@tanstack/react-query";
import { fetchDeliveryZones } from "@/lib/api";
import { DeliveryZone } from "@/lib/types";

export const DELIVERY_ZONE_QUERY_KEYS = {
  all: ["deliveryZones"] as const,
};

/**
 * Custom React Query hook for fetching delivery zones & rates.
 */
export function useDeliveryZonesQuery() {
  return useQuery<DeliveryZone[]>({
    queryKey: DELIVERY_ZONE_QUERY_KEYS.all,
    queryFn: () => fetchDeliveryZones(),
    staleTime: 1000 * 60 * 15, // 15 minutes
  });
}

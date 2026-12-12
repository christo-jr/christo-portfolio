import { useEffect, useState } from "react";
import { portfolioItems, type PortfolioItem } from "../data/portfolio";

export interface PortfolioDataState {
  items: PortfolioItem[];
  source: "api" | "fallback";
  isLoading: boolean;
}

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

export function usePortfolioData(): PortfolioDataState {
  const [items, setItems] = useState<PortfolioItem[]>(portfolioItems);
  const [source, setSource] = useState<"api" | "fallback">("fallback");
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPortfolio() {
      try {
        const res = await fetch(`${API_BASE_URL}/api/portfolio`, {
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error(`API returned ${res.status}`);
        }
        const data: unknown = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setItems(data as PortfolioItem[]);
          setSource("api");
        }
      } catch {
        // Gracefully keep local typed fallback data when backend is offline or aborted
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadPortfolio();

    return () => {
      controller.abort();
    };
  }, []);

  return { items, source, isLoading };
}

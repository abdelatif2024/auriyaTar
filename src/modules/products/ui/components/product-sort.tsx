"use client";

import { Button } from "@/components/ui/button";
import { UseProductFiltres } from "../../hooks/use-product-filters"
import { cn } from "@/lib/utils";

export const ProductSort = () => {
    const [filtres, setFiltres] = UseProductFiltres();

    return (

        <div className="flex items-center gap-2">
            <Button
                size="sm"
                className={cn(
                    "rounded-full bg-white hover:bg-white",
                    filtres.sort !== "curated" && 
                    "bg-transparent border-transparent hover:border-border hover:bg-transparent"
                )}
                variant="secondary"
                onClick={() => setFiltres({ sort: "curated" })}
            >
                Curated
            </Button>

            <Button
                size="sm"
                className={cn(
                    "rounded-full bg-white hover:bg-white",
                    filtres.sort !== "trending" && 
                    "bg-transparent border-transparent hover:border-border hover:bg-transparent"
                )}
                variant="secondary"
                onClick={() => setFiltres({ sort: "trending" })}
            >
                Trending
            </Button>

            <Button
                size="sm"
                className={cn(
                    "rounded-full bg-white hover:bg-white",
                    filtres.sort !== "hot_and_new" && 
                    "bg-transparent border-transparent hover:border-border hover:bg-transparent"
                )}
                variant="secondary"
                onClick={() => setFiltres({ sort: "hot_and_new" })}
            >
                Hot & New
            </Button>
        </div>
    );
};
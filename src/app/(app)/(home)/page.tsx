import { getQueryClient, trpc } from "@/trpc/server";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import type { SearchParams } from "nuqs/server";
import { loadProductFiltres } from "@/modules/products/searchParams";
import { ProductListView } from "@/modules/products/ui/views/products-list-view";
import { DEFAULT_LIMIT } from "@/constants";

interface Props {
    searchParams: Promise<SearchParams>;
};

const Page = async ({searchParams}: Props) => {

    const filtres = await loadProductFiltres(searchParams);

    const queryClient = getQueryClient();

    void queryClient.prefetchInfiniteQuery(trpc.products.getMany.infiniteQueryOptions({
        ...filtres,
        limit: DEFAULT_LIMIT,
    }));

    return (
        <HydrationBoundary state={dehydrate(queryClient)}>
            <ProductListView/>
        </HydrationBoundary>
    );
};

export default Page;
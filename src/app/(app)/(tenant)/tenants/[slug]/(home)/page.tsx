import type { SearchParams } from "nuqs/server";
import { DEFAULT_LIMIT } from "@/constants";

import { ProductListView } from "@/modules/products/ui/views/products-list-view";
import { loadProductFiltres } from "@/modules/products/searchParams";
import { getQueryClient, trpc } from "@/trpc/server";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

interface Props {
    searchParams: Promise<SearchParams>;
    params: Promise<{ slug: string }>
}

export const dynamic = "force-dynamic";

const Page = async ({ params, searchParams }: Props) => {

    const { slug } = await params;
    const filtres = await loadProductFiltres(searchParams);

    const queryClient = getQueryClient();
    void queryClient.prefetchInfiniteQuery(trpc.products.getMany.infiniteQueryOptions({
        ...filtres,
        tenantSlug: slug,
        limit: DEFAULT_LIMIT,
    }))

    return (
        <HydrationBoundary state={dehydrate(queryClient)}>
            <ProductListView tenantSlug = {slug} narrowView/>
        </HydrationBoundary>
    );
}

export default Page;
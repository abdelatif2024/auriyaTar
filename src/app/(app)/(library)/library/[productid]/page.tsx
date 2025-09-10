import { ProductView, ProductViewSkelton } from "@/modules/library/ui/views/product-view";
import { getQueryClient, trpc } from "@/trpc/server";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { Suspense } from "react";

export const dynamic = "force-dynamic";

const Page = async ({ params }: { params: { productid: string } }) => {
 
  const { productid } = params;

  const queryClient = getQueryClient();


  void queryClient.prefetchQuery(
    trpc.library.getOne.queryOptions({ productId: productid })
  );

  void queryClient.prefetchQuery(
    trpc.reviews.getOne.queryOptions({ productId: productid })
  );

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Suspense fallback={<ProductViewSkelton />}>
        <ProductView productId={productid} />
      </Suspense>
    </HydrationBoundary>
  );
};

export default Page;

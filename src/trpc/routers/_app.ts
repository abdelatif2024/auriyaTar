import { authRouter } from '@/modules/auth/server/procedures';
import { createTRPCRouter } from '../init';
import { categorieRouter } from '@/modules/categories/server/procedures';
import { productRouter } from '@/modules/products/server/procedures';
import { tagsRouter } from '@/modules/tags/server/procedures';
import { tenantsRouter } from '@/modules/tenants/server/procedures';
import { checkoutRouter } from '@/modules/checkout/server/procedures';
import { libraryRouter } from '../../modules/library/server/procedures';
import { reviewsRouter } from '@/modules/reviews/server/procedures';
export const appRouter = createTRPCRouter({
  auth: authRouter,
  products: productRouter,
  categories: categorieRouter,
  checkout: checkoutRouter,
  tags: tagsRouter,
  tenants: tenantsRouter,
  library: libraryRouter,
  reviews: reviewsRouter,
});
// export type definition of API
export type AppRouter = typeof appRouter;
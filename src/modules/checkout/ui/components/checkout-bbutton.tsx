import { useCart } from "../../hooks/use-cart";

import { cn, generateTenantURL } from '@/lib/utils';
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ShoppingBagIcon } from "lucide-react";


interface CheckoutButtonProps {
    className?: string;
    hideIfEmpt?: boolean;
    tenantSlug: string;
};

export const CheckoutButton = ({
    className,
    hideIfEmpt,
    tenantSlug,
}: CheckoutButtonProps) => {
    const { totalItems } = useCart(tenantSlug);

    if(hideIfEmpt && totalItems === 0) return null;

    return (
        <Button variant="elevated" asChild className={cn("bg-white", className)}>
            <Link href={`${generateTenantURL(tenantSlug)}/checkout`}>
                <ShoppingBagIcon /> {totalItems > 0 ? totalItems : ""}
            </Link>
        </Button>
    );
};
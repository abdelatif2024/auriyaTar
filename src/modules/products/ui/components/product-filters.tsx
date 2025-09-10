"use client";

import { cn } from "@/lib/utils";
import { ChevronDownIcon, ChevronRightIcon } from "lucide-react";
import { useState } from "react";
import { PriceFilter } from "./price-filtre";
import { UseProductFiltres } from "../../hooks/use-product-filters";
import { TagsFiltre } from "./tags-filtre";

interface Props {
    title: string;
    className?: string;
    children: React.ReactNode;
}

const ProductFiltre = ({ title, className, children }: Props) => {

    const [isOpen, setIsOpen] = useState(false);

    const Icon = isOpen ? ChevronDownIcon : ChevronRightIcon;

    return (
        <div className={cn(
            "p-4 border-b flex flex-col gap-2",
            className
        )}>

            <div
                onClick={() => setIsOpen((current) => !current)}
                className="flex items-center justify-between cursor-pointer"
            >
                <p className="font-medium">{title}</p>
                <Icon className="size-5" />
            </div>
            {isOpen && children}
        </div>
    );
};

export const ProductFilters = () => {

    const [filtres, setFiltres] = UseProductFiltres();

    const hasAntFiltres = Object.entries(filtres).some(([key, value]) => {

        if(key === "sort") return false;

        if(Array.isArray(value)) {
            return value.length > 0;
        }

        if (typeof value === "string") {
            return value !== "";
        }

        return value !== null;
    });

    const onClear = () => {
        setFiltres({
            minPrice: "",
            maxPrice: "",
            tags: [],
        });
    };

    const onChange = (key: keyof typeof filtres, value: unknown) => {
        setFiltres({ ...filtres, [key]: value });
    };

    return (
        <div className="border rounded-mb bg-white">
            <div className="p-4 border-b flex items-center justify-between">
                <p className="font-medium">Filters</p>
                {hasAntFiltres && (
                    <button className="underline cursor-pointer" onClick={() => onClear()} type="button">
                        Clear
                    </button>
                )}
            </div>
            <ProductFiltre title="Price" className="">
                <PriceFilter
                    minPrice={filtres.minPrice}
                    maxPrice={filtres.maxPrice}
                    onMinPriceChange={(value) => onChange("minPrice", value)}
                    onMaxPriceChange={(value) => onChange("maxPrice", value)}
                />
            </ProductFiltre>
            <ProductFiltre title="Tags" className="border-b-0">
                <TagsFiltre 
                value={filtres.tags}
                onChange={(value) => onChange("tags", value)}
                />
            </ProductFiltre>
        </div>
    );
};
"use client";

import { memo, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Plus, Minus } from "lucide-react";
import CardStack from "@/components/cardStack/CardStack";
import ProductImage from "@/components/shared/ProductImage";
import QuantityButton from "@/components/shared/QuantityButton";
import Button from "@/components/button/Button";
import { useTheme } from "@/providers/themeProvider/ThemeProvider";
import { useProducts } from "@/hooks/useProducts";
import { getButtonProps } from "@/lib/buttonUtils";
import { cls, shouldUseInvertedText } from "@/lib/utils";
import type { Product } from "@/lib/api/product";
import type { LucideIcon } from "lucide-react";
import type { ButtonConfig, ButtonAnimationType, GridVariant, CardAnimationType, TitleSegment } from "@/components/cardStack/types";
import type { CTAButtonVariant, ButtonPropsForVariant } from "@/components/button/types";
import type { TextboxLayout, InvertedBackground } from "@/providers/themeProvider/config/constants";

type ProductCardThreeGridVariant = Exclude<GridVariant, "timeline" | "items-top-row-full-width-bottom" | "full-width-top-items-bottom-row">;

type ProductCard = Product & {
    onQuantityChange?: (quantity: number) => void;
    initialQuantity?: number;
    priceButtonProps?: Partial<ButtonPropsForVariant<CTAButtonVariant>>;
    ingredients?: string; // Added for flip card back
};

interface ProductCardThreeProps {
    products?: ProductCard[];
    carouselMode?: "auto" | "buttons";
    gridVariant: ProductCardThreeGridVariant;
    uniformGridCustomHeightClasses?: string;
    animationType: CardAnimationType;
    title: string;
    titleSegments?: TitleSegment[];
    description: string;
    tag?: string;
    tagIcon?: LucideIcon;
    tagAnimation?: ButtonAnimationType;
    buttons?: ButtonConfig[];
    buttonAnimation?: ButtonAnimationType;
    textboxLayout: TextboxLayout;
    useInvertedBackground: InvertedBackground;
    ariaLabel?: string;
    className?: string;
    containerClassName?: string;
    cardClassName?: string;
    imageClassName?: string;
    textBoxTitleClassName?: string;
    textBoxTitleImageWrapperClassName?: string;
    textBoxTitleImageClassName?: string;
    textBoxDescriptionClassName?: string;
    cardNameClassName?: string;
    quantityControlsClassName?: string;
    gridClassName?: string;
    carouselClassName?: string;
    controlsClassName?: string;
    textBoxClassName?: string;
    textBoxTagClassName?: string;
    textBoxButtonContainerClassName?: string;
    textBoxButtonClassName?: string;
    textBoxButtonTextClassName?: string;
}

interface ProductCardItemProps {
    product: ProductCard;
    shouldUseLightText: boolean;
    isFromApi: boolean;
    onBuyClick?: (productId: string, quantity: number) => void;
    cardClassName?: string;
    imageClassName?: string;
    cardNameClassName?: string;
    quantityControlsClassName?: string;
}

// Helper function to generate ingredients based on product name
const getIngredients = (productName: string): string => {
    switch (productName) {
        case "Artisan Sourdough":
            return "Organic Wheat Flour, Water, Sourdough Starter (Flour, Water), Sea Salt.";
        case "French Croissant":
            return "Wheat Flour, Butter (Milk), Water, Sugar, Yeast, Salt, Milk Powder, Egg (for wash).";
        case "Chocolate Fudge Cake":
            return "Sugar, Wheat Flour, Cocoa Powder, Eggs, Butter (Milk), Milk, Baking Soda, Vanilla Extract, Salt, Dark Chocolate, Cream.";
        case "Blueberry Muffin":
            return "Wheat Flour, Blueberries, Sugar, Eggs, Milk, Vegetable Oil, Baking Powder, Vanilla Extract, Salt.";
        case "Almond Biscotti":
            return "Wheat Flour, Sugar, Almonds, Eggs, Butter (Milk), Baking Powder, Vanilla Extract, Almond Extract.";
        case "Apple Pie":
            return "Apples, Wheat Flour, Butter (Milk), Sugar, Cinnamon, Nutmeg, Lemon Juice, Salt, Water.";
        default:
            return "Flour, Sugar, Eggs, Butter, Milk, Baking Powder, Vanilla Extract, Salt.";
    }
};

const ProductCardItem = memo(({
    product,
    shouldUseLightText,
    isFromApi,
    onBuyClick,
    cardClassName = "",
    imageClassName = "",
    cardNameClassName = "",
    quantityControlsClassName = "",
}: ProductCardItemProps) => {
    const theme = useTheme();
    const [quantity, setQuantity] = useState(product.initialQuantity || 1);
    const [isFlipped, setIsFlipped] = useState(false); // State for card flip

    const handleIncrement = useCallback((e: React.MouseEvent) => {
        e.stopPropagation();
        const newQuantity = quantity + 1;
        setQuantity(newQuantity);
        product.onQuantityChange?.(newQuantity);
    }, [quantity, product]);

    const handleDecrement = useCallback((e: React.MouseEvent) => {
        e.stopPropagation();
        if (quantity > 1) {
            const newQuantity = quantity - 1;
            setQuantity(newQuantity);
            product.onQuantityChange?.(newQuantity);
        }
    }, [quantity, product]);

    const handleClick = useCallback(() => {
        if (isFromApi && onBuyClick) {
            onBuyClick(product.id, quantity);
        } else {
            product.onProductClick?.();
        }
    }, [isFromApi, onBuyClick, product, quantity]);

    const currentIngredients = product.ingredients || getIngredients(product.name);

    return (
        <article
            className={cls("card group relative h-full rounded-theme-capped [perspective:1000px] overflow-hidden", cardClassName)}
            onMouseEnter={() => setIsFlipped(true)}
            onMouseLeave={() => setIsFlipped(false)}
            onClick={handleClick} // Keep click functionality
            role="article"
            aria-label={`${product.name} - ${product.price}`}
        >
            <div className={cls("relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d]", isFlipped ? "[transform:rotateY(180deg)]" : "")}>
                {/* Front of the card */}
                <div className={cls("absolute w-full h-full [backface-visibility:hidden] flex flex-col gap-4 p-4 rounded-theme-capped bg-card", shouldUseLightText ? "text-background" : "text-foreground")}>
                    <ProductImage
                        imageSrc={product.imageSrc}
                        imageAlt={product.imageAlt || product.name}
                        isFavorited={product.isFavorited}
                        onFavoriteToggle={product.onFavorite}
                        imageClassName={imageClassName}
                    />

                    <div className="flex flex-col gap-3">
                        <h3 className={cls("text-xl font-medium leading-[1.15] truncate", shouldUseLightText ? "text-background" : "text-foreground", cardNameClassName)}>
                            {product.name}
                        </h3>

                        <div className={cls("flex items-center justify-between gap-4", quantityControlsClassName)}>
                            <div className="flex items-center gap-2">
                                <QuantityButton
                                    onClick={handleDecrement}
                                    ariaLabel="Decrease quantity"
                                    Icon={Minus}
                                />
                                <span className={cls("text-base font-medium min-w-[2ch] text-center leading-[1]", shouldUseLightText ? "text-background" : "text-foreground")}>
                                    {quantity}
                                </span>
                                <QuantityButton
                                    onClick={handleIncrement}
                                    ariaLabel="Increase quantity"
                                    Icon={Plus}
                                />
                            </div>

                            <Button
                                {...getButtonProps(
                                    {
                                        text: product.price,
                                        props: product.priceButtonProps,
                                    },
                                    0,
                                    theme.defaultButtonVariant
                                )}
                            />
                        </div>
                    </div>
                </div>

                {/* Back of the card */}
                <div className={cls("absolute w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] flex flex-col justify-center items-center p-4 rounded-theme-capped bg-card", shouldUseLightText ? "text-background" : "text-foreground")}>
                    <h4 className="text-xl font-medium mb-2">Ingredients</h4>
                    <ul className="text-sm text-center list-disc list-inside px-2">
                        {currentIngredients.split(', ').map((ingredient, i) => (
                            <li key={i}>{ingredient.trim()}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </article>
    );
});

ProductCardItem.displayName = "ProductCardItem";

const ProductCardThree = ({
    products: productsProp,
    carouselMode = "buttons",
    gridVariant,
    uniformGridCustomHeightClasses = "min-h-95 2xl:min-h-105",
    animationType,
    title,
    titleSegments,
    description,
    tag,
    tagIcon,
    tagAnimation = "opacity",
    buttons = [],
    buttonAnimation = "slide-up",
    textboxLayout,
    useInvertedBackground = false,
    ariaLabel = "Product section",
    className = "",
    containerClassName = "",
    cardClassName = "",
    imageClassName = "",
    textBoxTitleClassName = "",
    textBoxTitleImageWrapperClassName = "",
    textBoxTitleImageClassName = "",
    textBoxDescriptionClassName = "",
    cardNameClassName = "",
    quantityControlsClassName = "",
    gridClassName = "",
    carouselClassName = "",
    controlsClassName = "",
    textBoxClassName = "",
    textBoxTagClassName = "",
    textBoxButtonContainerClassName = "",
    textBoxButtonClassName = "",
    textBoxButtonTextClassName = "",
}: ProductCardThreeProps) => {
    const theme = useTheme();
    const router = useRouter();
    const { products: fetchedProducts, isLoading } = useProducts();
    const isFromApi = fetchedProducts.length > 0;
    const products = (isFromApi ? fetchedProducts : productsProp) as ProductCard[];
    const shouldUseLightText = shouldUseInvertedText(useInvertedBackground, theme.cardStyle);

    const handleProductClick = useCallback((product: ProductCard) => {
        if (isFromApi) {
            router.push(`/shop/${product.id}`);
        } else {
            product.onProductClick?.();
        }
    }, [isFromApi, router]);

    if (isLoading && !productsProp) {
        return (
            <div className="w-content-width mx-auto py-20 text-center">
                <p className="text-foreground">Loading products...</p>
            </div>
        );
    }

    if (!products || products.length === 0) {
        return null;
    }

    return (
        <CardStack
            useInvertedBackground={useInvertedBackground}
            mode={carouselMode}
            gridVariant={gridVariant}
            uniformGridCustomHeightClasses={uniformGridCustomHeightClasses}
            animationType={animationType}

            title={title}
            titleSegments={titleSegments}
            description={description}
            tag={tag}
            tagIcon={tagIcon}
            tagAnimation={tagAnimation}
            buttons={buttons}
            buttonAnimation={buttonAnimation}
            textboxLayout={textboxLayout}
            className={className}
            containerClassName={containerClassName}
            gridClassName={gridClassName}
            carouselClassName={carouselClassName}
            controlsClassName={controlsClassName}
            textBoxClassName={textBoxClassName}
            titleClassName={textBoxTitleClassName}
            titleImageWrapperClassName={textBoxTitleImageWrapperClassName}
            titleImageClassName={textBoxTitleImageClassName}
            descriptionClassName={textBoxDescriptionClassName}
            tagClassName={textBoxTagClassName}
            buttonContainerClassName={textBoxButtonContainerClassName}
            buttonClassName={textBoxButtonClassName}
            buttonTextClassName={textBoxButtonTextClassName}
            ariaLabel={ariaLabel}
        >
            {products?.map((product, index) => (
                <ProductCardItem
                    key={`${product.id}-${index}`}
                    product={{ ...product, onProductClick: () => handleProductClick(product) }}
                    shouldUseLightText={shouldUseLightText}
                    isFromApi={isFromApi}
                    cardClassName={cardClassName}
                    imageClassName={imageClassName}
                    cardNameClassName={cardNameClassName}
                    quantityControlsClassName={quantityControlsClassName}
                />
            ))}
        </CardStack>
    );
};

ProductCardThree.displayName = "ProductCardThree";

export default ProductCardThree;

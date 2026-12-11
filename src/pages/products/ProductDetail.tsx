import { Link, useParams } from "react-router-dom";
import { products } from "@/data/products";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import ProductCard from "@/components/products/ProductCard";
import { Separator } from "@/components/ui/separator";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  // CarouselNext,
  // CarouselPrevious,
} from "@/components/ui/carousel";
import { formatPrice } from "@/lib/utils";
import Rating from "@/components/products/Rating";
import AddToFavourite from "@/components/products/AddToFavourite";
import AddToCartForm from "@/components/products/AddToCartForm";

function ProductDetail() {
  //! 3. when someone clicks the product card, the website opens "/products/uuid1" and then the productdetail.tsx uses useParams() to get the productID and searches the original products array to find the matching product.
  const { productId } = useParams();
  const product = products.find((product) => product.id === productId);

  const [plugin] = React.useState(() =>
    Autoplay({ delay: 3000, stopOnInteraction: true }),
  );
  //! 4. Then, react displays the product information on the page since .find() has already found the product and loop with map.
  return (
    <div className="container mx-auto px-4">
      <Button variant="outline" className="mt-8">
        <Link to="/product">Back to Shop</Link>
      </Button>
      <section className="my-6 flex flex-col gap-8 md:flex-row md:gap-16">
        <Carousel plugins={[plugin]} className="w-full md:w-1/2">
          <CarouselContent>
            {product?.images.map((image) => (
              <CarouselItem key={image}>
                <div className="p-1">
                  <img
                    src={image}
                    alt={product.name}
                    className="size-full rounded-md object-cover"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
        <Separator className="mt-4 md:hidden" />
        <div className="flex w-full flex-col gap-4 md:w-1/2">
          <div className="space-y-2">
            <h2 className="mb-2 line-clamp-1 text-2xl font-bold">
              {product?.name}
            </h2>
            <p className="text-muted text-muted-foreground text-base">
              {formatPrice(Number(product?.price))}
            </p>
          </div>
          <Separator className="my-1.5" />
          <p className="">{product?.inventory} in stock</p>
          <div className="">
            <Rating rating={Number(product?.rating)} />
            <AddToFavourite
              productId={String(product?.id)}
              rating={Number(product?.rating)}
            />
          </div>
          <AddToCartForm canBuy={product?.status == "active"} />
        </div>
      </section>
      <section className="space-y-6 overflow-hidden">
        <h2 className="line-clamp-1 flex-1 text-2xl font-bold">
          More Products from Furniture Shop
        </h2>
        <ScrollArea className="pb-4">
          <div className="flex gap-4">
            {products.slice(0, 4).map((item) => (
              <ProductCard key={item.id} product={item} className="min-w-65" />
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </section>
    </div>
  );
  //! 1. this produt={item} sends that product's information to ProductCard.
}

export default ProductDetail;

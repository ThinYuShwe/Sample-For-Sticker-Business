import { Link } from "react-router-dom";
import type { Product } from "@/types/";
// import {products} from "@/data/products";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Icons } from "@/components/ui/icons";
import { formatPrice, cn } from "@/lib/utils";

// npx shadcn@latest add aspect-ratio
// interface ProductProps {
//   product: Product;
// }

// I'm going to create a product display card. To make this card, I need to receive the product's information.
interface ProductProps extends React.HTMLAttributes<HTMLDivElement> {
  // it means the card must receive product information
  product: Product;
}

//! 2. <Link to={`/products/${product.id}`} aria-label={product.name}> creates a link using that product's ID.
//! If the product ID is uuid1, then the link will be /products/uuid1.
function ProductCard({ product, className }: ProductProps) {
  return (
    <Card className={cn("size-full overflow-hidden rounded-lg", className)}>
      <Link to={`/products/${product.id}`} aria-label={product.name}>
        <CardHeader className="border-b p-0">
          <AspectRatio ratio={1 / 1} className="bg-muted">
            <img
              src={product.images[0]}
              alt="product image"
              className="size-full object-cover"
              loading="lazy"
            />
          </AspectRatio>
        </CardHeader>
        <CardContent className="space-y-1.5">
          <CardTitle className="line-clamp-1 text-lg font-semibold">
            {product.name}
          </CardTitle>
          <CardDescription className="line-clamp-1 text-sm">
            {formatPrice(product.price)}
            {product.discount > 0 && (
              <span className="ml-2 font-extralight line-through">
                {formatPrice(product.discount)}
              </span>
            )}
          </CardDescription>
        </CardContent>
      </Link>
      <CardFooter className="flex-col gap-2 p-4 pt-1">
        {product.status === "sold" ? (
          <Button
            type="submit"
            size="sm"
            disabled={true}
            className="h-8 w-full rounded-sm font-bold"
            aria-label="Sold Out"
          >
            Sold Out
          </Button>
        ) : (
          <Button
            type="submit"
            size="sm"
            disabled={true}
            className="h-8 w-full rounded-sm font-bold"
            aria-label="Add to Cart"
          >
            <Icons.plus className="mr-2 h-4 w-4" />
            Add to Cart
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}

export default ProductCard;

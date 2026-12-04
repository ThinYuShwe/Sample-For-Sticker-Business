import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Icons } from "@/components/ui/icons";

interface FavouriteProps extends ButtonProps {
  productId: string;
  rating: number;
}

function AddToFavourite({
  productId,
  rating,
  className,
  ...props
}: FavouriteProps) {
  return (
    <Button
      variant="secondary"
      size="icon"
      className={cn("shrint-0 size-8", className)}
      {...props}
    >
      <Icons.heart />
    </Button>
  );
}

export default AddToFavourite;

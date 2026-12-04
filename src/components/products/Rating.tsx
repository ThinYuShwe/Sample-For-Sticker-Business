import { Icons } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

interface RatingProp {
  rating: number;
}

function Rating({ rating }: RatingProp) {
  return (
    <div className="space-x flex items-center">
      {Array.from({ length: 5 }).map((_, i) => (
        <Icons.star
          key={i}
          className={cn(
            "size-4",
            rating >= i + 1
              ? "fill-yellow-500 text-yellow-400"
              : "text-muted-foreground",
          )}
        />
      ))}
    </div>
  );
}

export default Rating;

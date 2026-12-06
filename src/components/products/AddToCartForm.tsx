import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
// import { ArrowRight } from "lucide-react";
// import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { Icons } from "../ui/icons";
import { cn } from "cn";

const quantitySchema = z.object({
  quantity: z.number().min(1, "Please enter a valid quantity."),
});

interface showBuyNowProps {
  canBuy: boolean;
}

export function AddToCartForm({ canBuy }: showBuyNowProps) {
  const form = useForm<z.infer<typeof quantitySchema>>({
    resolver: zodResolver(quantitySchema),
    defaultValues: {
      quantity: 1,
    },
  });

  async function onSubmit(data: z.infer<typeof quantitySchema>) {
    console.log(data);
    // setLoading(true);
    toast.add({
      title: `Added ${data.quantity} item(s) to cart!`,
      type: "success",
    });
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="flex max-w-65 flex-col gap-4"
    >
      <div className="">
        <Button>
          <Icons.minus className="size-3" aria-hidden="true" />
          <span className="sr-only">Remove one item</span>
        </Button>
        <Controller
          name="quantity"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name} className="text-1xl">
                Quantity
              </FieldLabel>
              <div className="relative w-full">
                <Input
                  {...field}
                  id={field.name}
                  type="number"
                  placeholder="1"
                  className="border-foreground text-foreground placeholder:text-foreground border pr-12"
                  aria-invalid={fieldState.invalid}
                />
                <Button
                  type="submit"

                  className="bg-foreground absolute top-1/2 right-1 z-10 h-6 w-8 -translate-y-1/2 cursor-pointer border-2 border-black p-0"
                >
                  {/* {loading ? (
                  <Loader2 className="size-4 animate-spin text-white" />
                ) : (
                  <ArrowRight aria-hidden="true" className="text-white" />
                )} */}
                </Button>
              </div>

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Button>
          <Icons.plus className="size-3" aria-hidden="true" />
          <span className="sr-only">Add one item</span>
        </Button>
      </div>
      <div className="flex items-center space-x-2.5">
        <Button
          type="button"
          aria-label="Buy Now"
          size="sm"
          className={cn("bg-grey w-full font-bold", canBuy && "bg-slate-400")}
        >
          Buy Now
        </Button>
        <Button
          type="submit"
          aria-label="Add To Cart"
          variant={canBuy ? "outline" : "default"}
          size="sm"
          className="w-full font-semibold"
        >
          Add To Cart
        </Button>
      </div>
    </form>
  );
}

export default AddToCartForm;

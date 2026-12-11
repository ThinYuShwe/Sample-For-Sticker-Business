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
      <div className="flex flex-row">
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="size-8 shrink-0 cursor-pointer rounded-r-none"
        >
          <Icons.minus className="size-3" aria-hidden="true" />
          <span className="sr-only">Remove one item</span>
        </Button>
        <Controller
          name="quantity"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="w-fit">
              <FieldLabel htmlFor={field.name} className="sr-only">
                Quantity
              </FieldLabel>
              <div className="">
                <Input
                  {...field}
                  id={field.name}
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={100}
                  step={1}
                  className="h-8 w-26 rounded-none border text-center"
                  aria-invalid={fieldState.invalid}
                />
              </div>

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="size-8 shrink-0 cursor-pointer rounded-l-none"
        >
          <Icons.plus className="size-3" aria-hidden="true" />
          <span className="sr-only">Add one item</span>
        </Button>
      </div>
      <div className="flex w-full items-center gap-2.5 space-x-2.5">
        <Button
          type="button"
          aria-label="Buy Now"
          size="sm"
          className={cn(
            "min-w-0 flex-1 cursor-pointer bg-green-600 font-bold text-white",
            !canBuy && "bg-slate-400",
          )}
        >
          Buy Now
        </Button>
        <Button
          type="submit"
          aria-label="Add To Cart"
          variant={canBuy ? "outline" : "default"}
          size="sm"
          className="min-w-0 flex-1 cursor-pointer font-semibold"
        >
          Add To Cart
        </Button>
      </div>
    </form>
  );
}

export default AddToCartForm;

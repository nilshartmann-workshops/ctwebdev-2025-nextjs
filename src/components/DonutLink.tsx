import * as React from "react";

type DonutLinkProps = {
  variant: "lg" | "sm";
};

export function DonutLink({ variant, ...rest }: DonutLinkProps) {
  return (
    <a {...rest} className={variant === "lg" ? "text-4xl" : "text-base"} />
  );
}

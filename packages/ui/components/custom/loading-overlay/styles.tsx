import { tva } from "@gluestack-ui/utils/nativewind-utils";
import { isWeb } from "@gluestack-ui/utils/nativewind-utils";

const baseStyle = isWeb ? "flex flex-col relative z-0" : "";

export const taroLOStyle = tva({
  base: `justify-center items-center ${baseStyle}`,
  variants: {
    size: {
      lg: "w-6 h-6",
      md: "w-5 h-5",
      sm: "w-4 h-4",
    },
  },
});

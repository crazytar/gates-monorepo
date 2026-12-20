const baseStyle = "flex flex-col relative z-0";
import { cn } from "../../../utils";
export const taroLOStyle = cn({
  base: `justify-center items-center ${baseStyle}`,
  variants: {
    size: {
      lg: "w-6 h-6",
      md: "w-5 h-5",
      sm: "w-4 h-4",
    },
  },
});

/* @ds-generated ac8399c960d7381a — `pnpm ds:gen` 이 만든 파일입니다.
   Figma: Button (0:4856)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import figma from "@figma/code-connect";
import { Button } from "./Button";

figma.connect(Button, "https://www.figma.com/design/uYGL9wNG7uDO6CNxGpj5Er/Airbnb-UI-Kit--Community-?node-id=232-1522", {
  props: {
    variant: figma.enum("Type", {
      "Primary": "primary",
      "Secondary": "secondary",
      "Tertiary": "tertiary",
      "Link": "link",
    }),
    size: figma.enum("Size", {
      "Default": "default",
      "Small": "small",
    }),
    loading: figma.boolean("Loading"),
    fullWidth: figma.boolean("Full width"),
    disabled: figma.boolean("Disabled"),
    children: figma.string("Label"),
  },
  example: ({ variant, size, loading, fullWidth, disabled, children }) => (
    <Button variant={variant} size={size} loading={loading} fullWidth={fullWidth} disabled={disabled}>{children}</Button>
  ),
});

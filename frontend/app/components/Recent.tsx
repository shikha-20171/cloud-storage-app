import type { ComponentProps } from "react";
import FileList from "./FileList";

export default function Recent(props: ComponentProps<typeof FileList>) {
  return <FileList {...props} title="Recent Files" />;
}

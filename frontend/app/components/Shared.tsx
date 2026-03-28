import type { ComponentProps } from "react";
import FileList from "./FileList";

export default function Shared(props: ComponentProps<typeof FileList>) {
  return <FileList {...props} title="Shared Files" />;
}

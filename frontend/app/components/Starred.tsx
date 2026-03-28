import type { ComponentProps } from "react";
import FileList from "./FileList";

export default function Starred(props: ComponentProps<typeof FileList>) {
  return <FileList {...props} title="Starred Files" />;
}

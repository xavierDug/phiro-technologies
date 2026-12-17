import { NotFoundView } from "@/components/pages/not-found-view";

/** Rendered inside the English root layout, which already provides the chrome. */
export default function EnglishNotFound() {
  return <NotFoundView locale="en" />;
}

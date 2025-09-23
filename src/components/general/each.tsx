import type { ReactNode } from "react";
import { Children } from "react";

type EachProps<T = unknown> = {
  render: (item: T, index: number) => ReactNode;
  of: T[];
};

export function Each<T = unknown>({ render, of }: EachProps<T>): ReactNode[] {
  return Children.toArray(of.map((item, index) => render(item, index)));
}

// Usage example:
{
  /* <Each
  of={books}
  render={(item, index) => <li>{`${index}: ${item.title}`}</li>}
/>; */
}

import "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      [elemName: `anime-${string}`]: React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & Record<string, unknown>,
        HTMLElement
      >;
    }
  }
}

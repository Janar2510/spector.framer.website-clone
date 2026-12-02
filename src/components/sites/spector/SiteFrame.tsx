import { Nav } from "./Nav";
import { SiteFooter } from "./SiteFooter";
import { ScrollObserver } from "./motion";

export function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="sp-root">
      <ScrollObserver />
      <Nav />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}

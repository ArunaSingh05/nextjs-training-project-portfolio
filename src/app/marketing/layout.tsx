import { ReactNode } from "react";

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <section>
      <nav>
        <a href="/marketing/about">About</a> |{" "}
        <a href="/marketing/projects">Projects</a> |{" "}
        <a href="/marketing/contacts">Contacts</a>
      </nav>
      <hr />
      <div>{children}</div>
    </section>
  );
}

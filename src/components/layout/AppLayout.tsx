import type { ReactNode } from "react";

interface AppLayoutProps {
  header: ReactNode;
  sidebar: ReactNode;
  children: ReactNode;
}

export default function AppLayout({
  header,
  sidebar,
  children,
}: AppLayoutProps) {
  return (
    <div className="app-layout">
      {header}

      <div className="app-layout__body">
        {sidebar}

        <main className="app-layout__content">{children}</main>
      </div>
    </div>
  );
}

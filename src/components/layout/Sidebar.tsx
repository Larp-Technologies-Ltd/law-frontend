export type NavigationItem = {
  id: string;
  label: string;
};

interface SidebarProps {
  activeItem: string;
  onNavigate: (id: string) => void;
}

const navigationItems: NavigationItem[] = [
  { id: "library", label: "Law Library" },
  { id: "ai", label: "AI Assistant" },
  { id: "comparison", label: "Country Comparison" },
];

export default function Sidebar({ activeItem, onNavigate }: SidebarProps) {
  return (
    <aside className="app-sidebar">
      <nav className="app-sidebar__navigation">
        {navigationItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={
              activeItem === item.id
                ? "app-sidebar__item app-sidebar__item--active"
                : "app-sidebar__item"
            }
            onClick={() => onNavigate(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}

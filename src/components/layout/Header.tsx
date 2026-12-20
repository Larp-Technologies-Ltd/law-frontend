import CountrySelector from "../../features/country-selection/components/CountrySelector";

interface HeaderProps {
  title?: string;
}

export default function Header({ title = "Law Platform" }: HeaderProps) {
  return (
    <header className="app-header">
      <div className="app-header__brand">
        <span className="app-header__title">{title}</span>
      </div>
      <div className="app-header__actions">
        <div className="app-header__actions">
          <CountrySelector />
          <span className="app-header__status">Frontend Preview</span>
        </div>
      </div>
    </header>
  );
}

import { forwardRef, useState } from "react";
import type { ReactElement } from "react";
import "./LanguageMenu.css";

export type Language = "English" | "繁體中文" | "日本語" | "한국어";

export interface LanguageMenuProps {
  languages?: Language[];
  selected?: Language;
  onSelect?: (language: Language) => void;
  className?: string;
}

const defaultLanguages: Language[] = ["English", "繁體中文", "日本語", "한국어"];

export const LanguageMenu = forwardRef<HTMLDivElement, LanguageMenuProps>(function LanguageMenu(
  { languages = defaultLanguages, selected = "English", onSelect, className, ...rest },
  ref,
) {
  const [hoveredItem, setHoveredItem] = useState<Language | null>(null);

  const handleClick = (language: Language) => {
    onSelect?.(language);
  };

  return (
    <div ref={ref} className={`ds-language-menu ${className || ""}`} data-testid="ds-languagemenu" {...rest}>
      {languages.map((language) => (
        <button
          key={language}
          className={`ds-language-menu__item ${selected === language ? "ds-language-menu__item--selected" : ""} ${hoveredItem === language ? "ds-language-menu__item--hover" : ""}`}
          onClick={() => handleClick(language)}
          onMouseEnter={() => setHoveredItem(language)}
          onMouseLeave={() => setHoveredItem(null)}
        >
          <span className="ds-language-menu__label">{language}</span>
          {selected === language && (
            <svg className="ds-language-menu__check" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M13 4L6 11L3 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </button>
      ))}
    </div>
  );
});

import { navigate } from "../utils/routing";

export default function AppLink({ href, className, onClick, children }) {
  return (
    <a
      href={href}
      className={className}
      onClick={(event) => {
        if (
          href.startsWith("/") &&
          !event.metaKey &&
          !event.ctrlKey &&
          !event.shiftKey &&
          event.button === 0
        ) {
          event.preventDefault();
          navigate(href);
        }
        onClick?.(event);
      }}
    >
      {children}
    </a>
  );
}

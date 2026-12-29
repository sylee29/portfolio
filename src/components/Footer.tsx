import { site } from "@/content/site";

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>{site.footer.copyright}</span>
      </div>
    </footer>
  );
}

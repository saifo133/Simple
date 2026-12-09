import { Link } from "react-router-dom";
import { useLang, useSeo } from "../lib/i18n";
export default function NotFound() {
  const { tr } = useLang();
  useSeo(
    tr("الصفحة غير موجودة", "Page not found"),
    tr("الصفحة غير موجودة", "Page not found"),
  );
  return (
    <div className="wrap page-head section-end center">
      <h1>{tr("الصفحة غير موجودة", "Page not found")}</h1>
      <p>
        <Link className="btn" to="/">
          {tr("العودة للرئيسية", "Back to home")}
        </Link>
      </p>
    </div>
  );
}

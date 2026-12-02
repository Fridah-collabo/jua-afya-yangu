import { Compass } from "lucide-react";
import { Link } from "react-router-dom";
import { Container } from "../components/layout/Container";
import { buttonClasses } from "../components/ui/Button";
import { EmptyState } from "../components/ui/EmptyState";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function NotFoundPage() {
  useDocumentTitle("Ukurasa haupo");

  return (
    <div className="py-16">
      <Container>
        <EmptyState
          icon={Compass}
          title="Ukurasa huu haupo"
          description="Huenda kiungo ni cha zamani au kimeandikwa vibaya. Rudi nyumbani ili uendelee."
          action={
            <Link to="/" className={buttonClasses("primary")}>
              Rudi nyumbani
            </Link>
          }
        />
      </Container>
    </div>
  );
}

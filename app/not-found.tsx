import Link from "next/link";
import { MapPinOff } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container-x py-24 text-center">
      <MapPinOff className="mx-auto size-14 text-petrol" aria-hidden />
      <h1 className="h-display mt-6 text-4xl text-petrol">Pagina nu a fost găsită</h1>
      <p className="mt-3 text-lg text-ardezie">Poate a fost mutată. Încearcă de pe prima pagină.</p>
      <Link href="/" className="btn btn-primary mt-8">Înapoi acasă</Link>
    </div>
  );
}

import Link from "next/link";
import { Suspense } from "react";

function SuccessContent({ searchParams }: { searchParams: { name?: string } }) {
  const name = searchParams.name || "Usuario";

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-12 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="mb-6">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <svg
                className="w-8 h-8 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              ¡Mensaje Enviado!
            </h1>
            <p className="text-xl text-gray-600">
              Gracias {decodeURIComponent(name)}, tu mensaje ha sido procesado
              correctamente.
            </p>
          </div>

          <Link
            href="/"
            className="inline-block bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            Volver al Inicio
          </Link>
        </div>
      </div>
    </main>
  );
}

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ name?: string }>;
}) {
  const params = await searchParams;
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <SuccessContent searchParams={params} />
    </Suspense>
  );
}

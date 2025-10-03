import { ContactForm } from "@/components/contact-form";
import { Suspense } from "react";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Next.js + Cloudflare Pages
          </h1>
          <p className="text-xl text-gray-600">
            Demo de App Router con Server Actions desplegado en Cloudflare Pages
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Formulario de Contacto
          </h2>
          <Suspense fallback={<div>Cargando formulario...</div>}>
            <ContactForm />
          </Suspense>
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-500">
            Este formulario utiliza Server Actions para procesar los datos
          </p>
        </div>
      </div>
    </main>
  );
}

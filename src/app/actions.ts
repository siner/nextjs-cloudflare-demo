"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export type FormState = {
  message: string;
  type: "success" | "error" | null;
};

export async function submitContactForm(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  // Extraer datos del formulario
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const message = formData.get("message") as string;

  // Validación básica
  if (!name || !email || !message) {
    return {
      message: "Todos los campos son obligatorios",
      type: "error",
    };
  }

  // Validación de email básica
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return {
      message: "Por favor, introduce un email válido",
      type: "error",
    };
  }

  try {
    // Simular procesamiento (aquí conectarías con tu base de datos, API externa, etc.)
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // En un caso real, aquí guardarías en base de datos, enviarías email, etc.
    console.log("Datos del formulario:", { name, email, message });

    // Revalidar la página para mostrar los cambios
    revalidatePath("/");

    return {
      message: `¡Gracias ${name}! Tu mensaje ha sido enviado correctamente.`,
      type: "success",
    };
  } catch (error) {
    console.error("Error procesando formulario:", error);
    return {
      message: "Error interno del servidor. Inténtalo de nuevo.",
      type: "error",
    };
  }
}

// Server Action alternativa que muestra redirect
export async function submitAndRedirect(formData: FormData) {
  const name = formData.get("name") as string;

  if (!name) {
    throw new Error("Nombre es requerido");
  }

  // Procesar datos...
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Redirigir a página de éxito
  redirect(`/success?name=${encodeURIComponent(name)}`);
}

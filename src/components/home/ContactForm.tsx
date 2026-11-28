"use client";

import { useId, useRef, useState } from "react";
import { contactReasons } from "@/data/content";
import { contactFormEnabled } from "@/config/site";
import { ArrowButton } from "@/components/ui/ArrowLink";

type Field = "nombre" | "email" | "motivo" | "mensaje";
type Errors = Partial<Record<Field, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const nombre = String(data.get("nombre") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const motivo = String(data.get("motivo") ?? "");
  const mensaje = String(data.get("mensaje") ?? "").trim();

  if (nombre.length < 2) errors.nombre = "Ingresá tu nombre.";
  if (!email) errors.email = "Ingresá tu email.";
  else if (!EMAIL_RE.test(email)) errors.email = "Revisá el formato del email (por ejemplo, nombre@dominio.com).";
  if (!motivo) errors.motivo = "Elegí un motivo de consulta.";
  if (mensaje.length < 10) errors.mensaje = "Contanos un poco más (al menos 10 caracteres).";
  return errors;
}

const labels: Record<Field, string> = {
  nombre: "Nombre",
  email: "Email",
  motivo: "Motivo",
  mensaje: "Mensaje",
};

/**
 * Formulario sin backend: valida de forma accesible y, al enviarse, informa que el envío
 * aún no está habilitado. No simula éxito ni guarda datos.
 */
export function ContactForm() {
  const uid = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "invalid" | "disabled">("idle");
  const summaryRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);

  const fid = (f: Field) => `${uid}-${f}`;
  const eid = (f: Field) => `${uid}-${f}-error`;

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next = validate(new FormData(e.currentTarget));
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setStatus("invalid");
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    if (!contactFormEnabled) {
      setStatus("disabled");
      requestAnimationFrame(() => statusRef.current?.focus());
    }
  }

  function onBlurField(field: Field, form: HTMLFormElement | null) {
    if (!form || errors[field] === undefined) return;
    const next = validate(new FormData(form));
    setErrors((prev) => ({ ...prev, [field]: next[field] }));
  }

  const fieldClass = (f: Field) =>
    `mt-3 block w-full border-0 border-b bg-transparent px-0 py-3 text-base text-night placeholder:text-muted/80 focus:border-sky-deep focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 ${
      errors[f] ? "border-[#a3261b]" : "border-control"
    }`;

  const errorList = (Object.keys(errors) as Field[]).filter((k) => errors[k]);

  return (
    <form noValidate onSubmit={onSubmit} aria-describedby={`${uid}-aviso`} className="w-full">
      <p id={`${uid}-aviso`} className="mb-10 text-xs text-muted">
        Formulario en prueba: todavía no envía datos.
      </p>

      {status === "invalid" && errorList.length > 0 ? (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="mb-10 border-l-2 border-[#a3261b] pl-4 text-sm text-body focus:outline-none"
        >
          <p className="font-semibold text-night">Revisá {errorList.length === 1 ? "el siguiente campo" : "los siguientes campos"}:</p>
          <ul className="mt-2 list-inside list-disc">
            {errorList.map((f) => (
              <li key={f}>
                <a href={`#${fid(f)}`} className="underline underline-offset-4">
                  {labels[f]}: {errors[f]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="grid gap-10 md:grid-cols-2 md:gap-x-8">
        <div>
          <label htmlFor={fid("nombre")} className="type-eyebrow text-muted">
            Nombre <span aria-hidden="true">*</span>
          </label>
          <input
            id={fid("nombre")}
            name="nombre"
            type="text"
            autoComplete="name"
            required
            aria-invalid={errors.nombre ? true : undefined}
            aria-describedby={errors.nombre ? eid("nombre") : undefined}
            onBlur={(e) => onBlurField("nombre", e.currentTarget.form)}
            className={fieldClass("nombre")}
          />
          {errors.nombre ? (
            <p id={eid("nombre")} className="mt-2 text-sm text-[#a3261b]">
              {errors.nombre}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={fid("email")} className="type-eyebrow text-muted">
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            id={fid("email")}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? eid("email") : undefined}
            onBlur={(e) => onBlurField("email", e.currentTarget.form)}
            className={fieldClass("email")}
          />
          {errors.email ? (
            <p id={eid("email")} className="mt-2 text-sm text-[#a3261b]">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div className="md:col-span-2">
          <label htmlFor={fid("motivo")} className="type-eyebrow text-muted">
            Motivo <span aria-hidden="true">*</span>
          </label>
          <select
            id={fid("motivo")}
            name="motivo"
            required
            defaultValue=""
            aria-invalid={errors.motivo ? true : undefined}
            aria-describedby={errors.motivo ? eid("motivo") : undefined}
            onBlur={(e) => onBlurField("motivo", e.currentTarget.form)}
            className={`${fieldClass("motivo")} cursor-pointer appearance-none rounded-none`}
          >
            <option value="" disabled>
              Elegí una opción
            </option>
            {contactReasons.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          {errors.motivo ? (
            <p id={eid("motivo")} className="mt-2 text-sm text-[#a3261b]">
              {errors.motivo}
            </p>
          ) : null}
        </div>

        <div className="md:col-span-2">
          <label htmlFor={fid("mensaje")} className="type-eyebrow text-muted">
            Mensaje <span aria-hidden="true">*</span>
          </label>
          <textarea
            id={fid("mensaje")}
            name="mensaje"
            rows={4}
            required
            aria-invalid={errors.mensaje ? true : undefined}
            aria-describedby={errors.mensaje ? eid("mensaje") : undefined}
            onBlur={(e) => onBlurField("mensaje", e.currentTarget.form)}
            className={`${fieldClass("mensaje")} resize-y`}
          />
          {errors.mensaje ? (
            <p id={eid("mensaje")} className="mt-2 text-sm text-[#a3261b]">
              {errors.mensaje}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-12 flex flex-wrap items-center gap-6">
        <ArrowButton type="submit">Enviar consulta</ArrowButton>
      </div>

      <p
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className={`mt-8 text-sm leading-relaxed focus:outline-none ${status === "disabled" ? "text-night" : "sr-only"}`}
      >
        {status === "disabled"
          ? "Los datos son válidos, pero el envío todavía no está habilitado: tu consulta no fue enviada ni guardada."
          : ""}
      </p>
    </form>
  );
}

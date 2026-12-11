import { useState } from "react";
import { MailIcon, CheckIcon } from "./Icons.jsx";

// mailto: depende de tener un cliente de correo configurado, así que el botón
// copia la dirección al portapapeles y avisa con un cambio de estado.
export default function EmailButton({ email, className = "btn fill" }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Fallback para navegadores/contextos sin Clipboard API
      const t = document.createElement("textarea");
      t.value = email;
      t.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(t);
      t.select();
      try { document.execCommand("copy"); } catch { /* sin soporte */ }
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <button type="button" className={className + (copied ? " copied" : "")} onClick={copy} title="Copiar mail">
      {copied ? <CheckIcon /> : <MailIcon />}
      <span aria-live="polite">{copied ? "¡Mail copiado!" : email}</span>
    </button>
  );
}

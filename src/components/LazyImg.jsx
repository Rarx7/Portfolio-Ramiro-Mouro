import { useEffect, useRef, useState } from "react";

// La imagen real solo se pide cuando el contenedor se acerca al viewport
export default function LazyImg({ src, alt }) {
  const box = useRef(null);
  const [url, setUrl] = useState(null);
  const [ok, setOk] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setUrl(src);
        io.disconnect();
      }
    }, { rootMargin: "200px" });
    io.observe(box.current);
    return () => io.disconnect();
  }, [src]);

  return (
    <div className="img" ref={box}>
      {url && (
        <img src={url} alt={alt} loading="lazy" decoding="async"
             className={ok ? "ok" : ""} onLoad={() => setOk(true)} />
      )}
    </div>
  );
}

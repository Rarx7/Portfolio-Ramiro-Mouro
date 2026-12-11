import { useEffect, useRef, useState } from "react";

// Video corto en loop (reemplazo liviano de un GIF).
// Muestra el poster y recién descarga el video cuando se acerca al viewport.
export default function LazyMedia({ name, alt, fit = "cover", className = "" }) {
  const box = useRef(null);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); io.disconnect(); }
    }, { rootMargin: "200px" });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  return (
    <div className={"img " + className} ref={box}>
      {visible && (
        <video
          className={ready ? "ok" : ""}
          style={{ objectFit: fit }}
          poster={`/media/${name}.jpg`}
          src={`/media/${name}.mp4`}
          aria-label={alt}
          autoPlay loop muted playsInline preload="auto"
          onLoadedData={() => setReady(true)}
        />
      )}
    </div>
  );
}

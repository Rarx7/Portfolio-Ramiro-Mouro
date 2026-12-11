import useReveal from "../hooks/useReveal.js";

export default function Reveal({ children, delay = 0, as: Tag = "div", className = "", ...props }) {
  const ref = useReveal();
  return (
    <Tag ref={ref} className={"reveal " + className} style={{ transitionDelay: delay + "ms" }} {...props}>
      {children}
    </Tag>
  );
}

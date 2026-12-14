// Capturas de los proyectos: se detectan por NOMBRE DE ARCHIVO en src/assets/projects/.
// No hace falta tocar código ni frontmatter: guardás la imagen con el nombre correcto y aparece.
//
//   <slug>.<ext>            -> portada (lista de la home + cabecera del caso)
//   <slug>--<nombre>.<ext>  -> imagen extra del caso (se declara en `images` del .md)
//
// <slug> es el nombre del archivo .md del proyecto (ej. "ciencia-cerca").
// Extensiones: png, jpg, jpeg, webp, avif. Si el archivo no existe, simplemente no se muestra.
const files = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/projects/*.{png,jpg,jpeg,webp,avif}",
  { eager: true }
);

const byName = new Map<string, ImageMetadata>();
for (const [path, mod] of Object.entries(files)) {
  const name = path.split("/").pop()!.replace(/\.[^.]+$/, "");
  byName.set(name, mod.default);
}

export const getCover = (slug: string): ImageMetadata | undefined => byName.get(slug);
export const getImage = (slug: string, name: string): ImageMetadata | undefined =>
  byName.get(`${slug}--${name}`);

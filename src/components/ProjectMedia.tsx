import type { Project } from "@/data/projects";

/** Screenshot in a fixed 16:10 box (no layout shift), or a "code card" for projects without a live site. */
export function ProjectMedia({ project, eager = false, sizes }: { project: Project; eager?: boolean; sizes: string }) {
  const box = "aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-border";
  if (!project.screen) {
    return (
      <div className={`${box} flex flex-col justify-end gap-2 bg-surface-2 p-5`} aria-hidden="true">
        <span className="text-lg font-semibold">{project.name}</span>
        <span className="font-mono text-xs text-muted">{project.stack.join(" · ")}</span>
      </div>
    );
  }
  const src = (w: number, ext: string) => `/screens/${project.screen}-${w}.${ext}`;
  const set = (ext: string) => `${src(640, ext)} 640w, ${src(1280, ext)} 1280w`;
  return (
    <picture className={`${box} block bg-surface-2`}>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        src={src(1280, "webp")}
        alt={`Screenshot of ${project.name} home page`}
        width={1280}
        height={800}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="h-full w-full object-cover object-top"
      />
    </picture>
  );
}

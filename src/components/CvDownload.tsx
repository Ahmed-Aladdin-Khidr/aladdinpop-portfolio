import manifest from "@/data/cv.json";

const current = manifest.releases.find((release) => release.version === manifest.current);
if (!current) throw new Error("Current master CV release is missing");

export function CvDownload({ placement, className }: { placement: string; className?: string }) {
  return (
    <a href={current!.href} download={current!.filename} className={className}
      data-cv-version={current!.version} data-cv-placement={placement}>
      Download CV <span className="pf-cv-format">(PDF)</span>
    </a>
  );
}

import Image from "next/image";
import { ArrowDown } from "lucide-react";
import type { ArchitectureLayer } from "@/types/portfolio";

interface ArchitectureDiagramProps {
  imageSrc?: string;
  imageAlt?: string;
  caption: string;
  layers: ArchitectureLayer[];
}

export function ArchitectureDiagram({
  imageSrc,
  imageAlt,
  caption,
  layers,
}: ArchitectureDiagramProps) {
  return (
    <figure className="rounded-2xl border border-hairline bg-surface p-6 sm:p-8">
      {imageSrc ? (
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-hairline bg-ivory-elevated">
          <Image
            src={imageSrc}
            alt={imageAlt ?? caption}
            fill
            sizes="(max-width: 1024px) 100vw, 960px"
            className="object-contain p-4"
          />
        </div>
      ) : (
        <div className="space-y-4">
          {layers.map((layer, index) => (
            <div key={layer.layerName}>
              <div className="rounded-xl border border-hairline bg-ivory-elevated p-5">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="max-w-sm">
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-electric">
                      Layer 0{index + 1}
                    </span>
                    <h4 className="mt-1 font-display text-base font-semibold text-navy">
                      {layer.layerName}
                    </h4>
                    {layer.description && (
                      <p className="mt-1 text-xs leading-relaxed text-muted">
                        {layer.description}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {layer.nodes.map((node) => (
                      <div
                        key={node}
                        className="rounded-lg border border-hairline bg-surface px-4 py-2.5 font-mono text-xs font-medium text-navy shadow-2xs"
                      >
                        {node}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {index < layers.length - 1 && (
                <div className="flex justify-center py-1.5" aria-hidden="true">
                  <ArrowDown className="h-4 w-4 text-electric/70" strokeWidth={1.75} />
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <figcaption className="mt-4 font-mono text-xs text-muted">
        {caption}
      </figcaption>
    </figure>
  );
}

import Image from "next/image";

export default function VisualRecord({
  className = "",
  image,
  priority = false,
  title = "Visual record pending"
}) {
  if (image?.src) {
    const isBoard = image.type === "board";
    return (
      <div
        className={`relative overflow-hidden bg-[#0B1410] ${className}`}
        data-media-type={image.type ?? undefined}
      >
        <Image
          src={image.src}
          alt={image.alt ?? ""}
          fill
          priority={priority}
          sizes={image.sizes ?? "(min-width: 1024px) 42vw, 92vw"}
          className={
            isBoard
              ? "object-contain bg-[rgba(2,6,4,0.72)]"
              : "object-cover opacity-85 saturate-[0.82]"
          }
        />
        {isBoard ? null : (
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#050807]/70" />
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden border border-[rgba(216,226,203,0.12)] bg-[#0B1410] ${className}`}
    >
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(243,235,221,0.055)_1px,transparent_1px),linear-gradient(0deg,rgba(243,235,221,0.05)_1px,transparent_1px)] [background-size:34px_34px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(192,166,106,0.14),transparent_24%),radial-gradient(circle_at_82%_72%,rgba(143,175,145,0.14),transparent_32%)]" />
      <div className="absolute left-[12%] top-[18%] h-[52%] w-[42%] border-l border-t border-[#F3EBDD]/26" />
      <div className="absolute right-[14%] top-[22%] h-[44%] w-[34%] border-r border-t border-[#C0A66A]/44" />
      <div className="absolute bottom-[20%] left-[23%] h-px w-[52%] bg-[#F3EBDD]/22" />
      <div className="absolute bottom-[28%] left-[36%] h-[34%] w-px bg-[#8FAF91]/38" />
      <div className="absolute right-[20%] top-[42%] h-10 w-10 rounded-full border border-[#C0A66A]/36" />
      <div className="absolute left-3 top-3 h-4 w-4 border-l border-t border-[#F3EBDD]/40" />
      <div className="absolute bottom-3 right-3 h-4 w-4 border-b border-r border-[#F3EBDD]/40" />
      <p className="absolute bottom-4 left-4 font-mono text-[9px] uppercase tracking-[0.2em] text-[#F3EBDD]/56">
        {title}
      </p>
    </div>
  );
}

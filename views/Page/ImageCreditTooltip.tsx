"use client";

import { PointerEvent as ReactPointerEvent, ReactNode, useState } from "react";

type TImageCreditTooltipProps = {
  title?: string;
  className?: string;
  children: ReactNode;
};

export const ImageCreditTooltip = ({
  title,
  className,
  children,
}: TImageCreditTooltipProps) => {
  const [isOpen, setIsOpen] = useState(false);

  function stopInteraction(event: ReactPointerEvent<HTMLButtonElement>) {
    event.stopPropagation();
  }

  return (
    <div
      className={["group/credit relative hover:z-[999]", className]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="relative w-full">
        {children}
        {!!title && (
          <div
            aria-hidden={!isOpen}
            className={[
              "absolute inset-0 flex items-center justify-center overflow-auto p-4 text-black sm:p-6",
              "bg-white/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-xl backdrop-saturate-150",
              "transition-[backdrop-filter,background-color,opacity] duration-500",
              isOpen
                ? "pointer-events-auto opacity-100"
                : "pointer-events-none bg-white/0 opacity-0 backdrop-blur-none",
            ].join(" ")}
          >
            <div className="relative w-full max-w-sm bg-white/65 px-5 py-5 text-left shadow-[0_8px_32px_rgba(0,0,0,0.08)] backdrop-blur-md sm:px-7 sm:py-6">
              <p className="max-h-[min(45vh,16rem)] overflow-y-auto whitespace-pre-wrap break-words font-denton text-base leading-snug tracking-[-0.02em] sm:text-lg">
                {title}
              </p>
            </div>
          </div>
        )}
      </div>
      {!!title && (
        <div className="absolute right-1 top-1 z-[1000]">
          <button
            type="button"
            aria-label={isOpen ? "Fechar créditos" : "Mostrar créditos"}
            aria-expanded={isOpen}
            onPointerDown={stopInteraction}
            onClick={(event) => {
              event.stopPropagation();
              setIsOpen((open) => !open);
            }}
            className={[
              "flex h-6 w-6 items-center justify-center rounded-full cursor-pointer",
              "bg-white/80 font-helvetica text-sm leading-none text-black shadow-sm",
              "transition-transform duration-200",
            ].join(" ")}
          >
            {isOpen ? "×" : "ⓘ"}
          </button>
        </div>
      )}
    </div>
  );
};

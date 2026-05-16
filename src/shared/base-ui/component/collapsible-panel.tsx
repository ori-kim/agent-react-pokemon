import { Collapsible } from "@base-ui/react/collapsible";
import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/shared/shadcn/utils/cn";

export type CollapsiblePanelProps = {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
};

export function CollapsiblePanel({ title, children, defaultOpen = false }: CollapsiblePanelProps) {
  return (
    <Collapsible.Root className="rounded-md border border-border bg-card" defaultOpen={defaultOpen}>
      <Collapsible.Trigger className="group flex w-full items-center justify-between gap-3 px-4 py-3 text-left font-medium text-sm">
        {title}
        <ChevronDown
          aria-hidden="true"
          className={cn("size-4 transition-transform", "group-data-[panel-open]:rotate-180")}
        />
      </Collapsible.Trigger>
      <Collapsible.Panel className="border-border border-t px-4 py-4">{children}</Collapsible.Panel>
    </Collapsible.Root>
  );
}

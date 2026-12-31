"use client";

import { DialogTrigger } from "react-aria-components";

import { Icon } from "~/components/ui/icon";
import { Popover } from "~/components/ui/popover";
import { IconButton } from "~/components/ui/icon-button";

import CompletionStatsPanel from "./CompletionStatsPanel";

export default function CompletionStats() {
  return (
    <DialogTrigger>
      <IconButton variant="ghost" className="bg-muted text-(--color-fg-positive) rounded-full">
        <Icon name="check-circle" size="sm" />
      </IconButton>
      <Popover showArrow placement="bottom" className="w-[250px]">
        <CompletionStatsPanel />
      </Popover>
    </DialogTrigger>
  );
}

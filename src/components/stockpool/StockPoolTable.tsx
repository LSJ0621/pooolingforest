"use client";

import { useRouter } from "next/navigation";
import { Plus, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { formatDate, formatKrw, formatVin } from "@/lib/format";
import { CONTAINER_SIZE_LABEL, type Vehicle } from "@/types";

type Props = {
  vehicles: Vehicle[];
  selectedVins: Set<string>;
  onToggle: (vin: string) => void;
};

export function StockPoolTable({ vehicles, selectedVins, onToggle }: Props) {
  const router = useRouter();
  return (
    <div className="overflow-hidden rounded-md border bg-white">
      <Table>
        <TableHeader>
          <TableRow className="bg-slate-50 hover:bg-slate-50">
            <TableHead className="w-10" />
            <TableHead className="w-[180px]">VIN</TableHead>
            <TableHead>차종</TableHead>
            <TableHead className="w-20">연식</TableHead>
            <TableHead className="w-24">사이즈</TableHead>
            <TableHead className="w-32 text-right">매입가</TableHead>
            <TableHead className="w-28">검증 완료</TableHead>
            <TableHead className="w-12" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {vehicles.map((v) => {
            const checked = selectedVins.has(v.vin);
            return (
              <TableRow
                key={v.vin}
                className={cn(
                  "transition-colors hover:bg-slate-50",
                  checked && "bg-sky-50/40",
                )}
              >
                <TableCell>
                  <Checkbox
                    checked={checked}
                    onCheckedChange={() => onToggle(v.vin)}
                    aria-label={`${v.vin} 선택`}
                  />
                </TableCell>
                <TableCell
                  className="cursor-pointer font-mono text-xs text-slate-700"
                  onClick={() => router.push(`/vehicles/${v.vin}`)}
                >
                  {formatVin(v.vin, true)}
                </TableCell>
                <TableCell className="text-sm font-medium text-slate-900">
                  {v.model}
                </TableCell>
                <TableCell className="tabular-nums text-sm text-slate-700">
                  {v.year}
                </TableCell>
                <TableCell className="text-sm text-slate-700">
                  {CONTAINER_SIZE_LABEL[v.size]}
                </TableCell>
                <TableCell className="text-right tabular-nums text-sm text-slate-900">
                  {formatKrw(v.purchase.price)}
                </TableCell>
                <TableCell className="text-xs text-slate-500">
                  {formatDate(v.purchase.purchaseDate)}
                </TableCell>
                <TableCell>
                  <Button
                    size="icon"
                    variant={checked ? "secondary" : "ghost"}
                    className="h-7 w-7"
                    onClick={() => onToggle(v.vin)}
                    aria-label={checked ? "카트에서 제거" : "카트에 추가"}
                  >
                    {checked ? (
                      <Check size={14} aria-hidden />
                    ) : (
                      <Plus size={14} aria-hidden />
                    )}
                  </Button>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}

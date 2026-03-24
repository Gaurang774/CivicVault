"use client";

import { useMemo } from "react";
import Link from "next/link";
import { Document } from "@/types/document.types";
import { formatFileSize, formatDate } from "@/lib/utils/formatters";
import { StatusPill } from "@/components/shared/StatusPill";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Cpu } from "lucide-react";

interface DocTableProps {
  data: Document[];
  isLoading: boolean;
}

export function DocTable({ data, isLoading }: DocTableProps) {
  const columns = useMemo<ColumnDef<Document>[]>(
    () => [
      {
        accessorKey: "title",
        header: "Document Name",
        cell: ({ row }) => {
          const doc = row.original;
          return (
            <div className="flex flex-col">
              <Link href={`/docvault/${doc.id}`} className="font-semibold text-primary hover:underline line-clamp-1">
                {doc.title}
              </Link>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-muted-foreground">{doc.metadata.type}</span>
                {doc.source === "digiscan" && (
                  <span className="inline-flex items-center gap-1 text-[10px] bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300 px-1.5 py-0.5 rounded font-medium">
                    <Cpu className="w-3 h-3" /> DigiScan
                  </span>
                )}
              </div>
            </div>
          );
        },
      },
      {
        accessorKey: "metadata.department",
        header: "Department",
        cell: ({ row }) => (
          <span className="text-sm">{row.original.metadata.department}</span>
        ),
      },
      {
        accessorKey: "uploadDate",
        header: "Date Uploaded",
        cell: ({ row }) => (
          <span className="text-sm text-muted-foreground whitespace-nowrap">
            {formatDate(row.original.uploadDate)}
          </span>
        ),
      },
      {
        accessorKey: "fileSize",
        header: "File Size",
        cell: ({ row }) => (
          <span className="text-sm text-muted-foreground font-mono">
            {formatFileSize(row.original.fileSize)}
          </span>
        ),
      },
      {
        accessorKey: "verificationStatus",
        header: "Status",
        cell: ({ row }) => (
          <StatusPill status={row.original.verificationStatus} className="w-fit" />
        ),
      },
    ],
    []
  );

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (isLoading) {
    return (
      <div className="rounded-md border bg-card text-card-foreground shadow-sm overflow-hidden h-96 flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
          <p className="text-muted-foreground">Loading documents...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-md border bg-card text-card-foreground shadow-sm overflow-hidden">
      <Table>
        <TableHeader className="bg-muted/50">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                return (
                  <TableHead key={header.id} className="font-semibold text-foreground whitespace-nowrap">
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
                className="hover:bg-muted/30 transition-colors"
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id} className="py-3 items-center">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center text-muted-foreground">
                No documents found matching the current filters.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}

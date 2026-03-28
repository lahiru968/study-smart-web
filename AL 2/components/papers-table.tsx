"use client"

import { useState } from "react"
import { Download, Eye, Search, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { PaperEntry } from "@/lib/past-papers-data"

interface PapersTableProps {
  papers: PaperEntry[]
  subjectTitle: string
}

export function PapersTable({ papers, subjectTitle }: PapersTableProps) {
  const [searchYear, setSearchYear] = useState("")

  const filteredPapers = papers.filter((paper) =>
    paper.year.toString().includes(searchYear)
  )

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search by year (e.g., 2024)"
          value={searchYear}
          onChange={(e) => setSearchYear(e.target.value)}
          className="glass pl-10 border-white/20 bg-white/60 focus-visible:ring-primary"
        />
      </div>

      {/* Table */}
      <div className="glass-card overflow-hidden rounded-2xl shadow-lg">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-white/20 bg-primary/5 hover:bg-primary/5">
              <TableHead className="w-[140px] px-4 py-3 font-semibold text-foreground">
                Year
              </TableHead>
              <TableHead className="px-4 py-3 font-semibold text-foreground">
                Past Paper
              </TableHead>
              <TableHead className="px-4 py-3 font-semibold text-foreground">
                Marking Scheme
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredPapers.length > 0 ? (
              filteredPapers.map((paper) => (
                <TableRow 
                  key={paper.year} 
                  className="border-b border-white/10 transition-colors hover:bg-primary/5"
                >
                  <TableCell className="px-4 py-4 font-medium">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <FileText className="h-4 w-4" />
                      </div>
                      <span className="text-foreground">{paper.year}</span>
                    </div>
                  </TableCell>
                  <TableCell className="px-4 py-4">
                    <Button
                      asChild
                      size="sm"
                      className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      <a 
                        href={paper.paperUrl} 
                        download
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Download className="h-4 w-4" />
                        <span className="hidden sm:inline">Download PDF</span>
                        <span className="sm:hidden">PDF</span>
                      </a>
                    </Button>
                  </TableCell>
                  <TableCell className="px-4 py-4">
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="gap-2 border-secondary bg-secondary/10 text-secondary-foreground hover:bg-secondary hover:text-secondary-foreground"
                    >
                      <a 
                        href={paper.markingUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                      >
                        <Eye className="h-4 w-4" />
                        <span className="hidden sm:inline">View Marking</span>
                        <span className="sm:hidden">View</span>
                      </a>
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell 
                  colSpan={3} 
                  className="h-32 text-center text-muted-foreground"
                >
                  <div className="flex flex-col items-center gap-2">
                    <Search className="h-8 w-8 opacity-40" />
                    <p>No papers found for &quot;{searchYear}&quot;</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSearchYear("")}
                      className="text-primary"
                    >
                      Clear search
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Summary */}
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <p>
          Showing {filteredPapers.length} of {papers.length} papers
        </p>
        <p className="hidden sm:block">
          {subjectTitle} A/L Past Papers (2016-2024)
        </p>
      </div>
    </div>
  )
}

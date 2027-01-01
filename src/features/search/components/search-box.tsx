"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Command from "@/components/ui/command/command";
import CommandInput from "@/components/ui/command/command-input";
import Kbd from "@/components/ui/kbd/kbd";
import matchSearch from "../match-search";
import SearchResults, { type SearchResultsProps } from "./search-results";

interface SearchBoxProps {
  products: SearchResultsProps["products"];
}

export default function SearchBox({ products }: SearchBoxProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      inputRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <Command
      filter={matchSearch}
      label="Cari halaman atau dagangan"
      className="group/search relative h-11 w-64 overflow-visible rounded-full p-0 max-lg:w-11 max-lg:focus-within:absolute max-lg:focus-within:inset-x-4 max-lg:focus-within:z-10 max-lg:focus-within:w-auto max-lg:focus-within:bg-background"
      onFocus={(event) => event.target === event.currentTarget && inputRef.current?.focus()}
      onKeyDown={(event) => event.key === "Escape" && inputRef.current?.blur()}
    >
      <CommandInput
        ref={inputRef}
        value={query}
        placeholder="Cari..."
        className="max-lg:not-focus:placeholder:text-transparent"
        onValueChange={setQuery}
        onFocus={() => setIsOpen(true)}
        onBlur={() => {
          setIsOpen(false);
          setQuery("");
        }}
      />
      <Kbd className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 group-focus-within/search:hidden max-lg:hidden">
        Ctrl K
      </Kbd>
      {isOpen && (
        <SearchResults
          products={products}
          onVisit={(href) => {
            inputRef.current?.blur();
            router.push(href);
          }}
        />
      )}
    </Command>
  );
}

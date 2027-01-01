"use client";

import Command from "@/components/ui/command/command";
import CommandInput from "@/components/ui/command/command-input";
import Kbd from "@/components/ui/kbd/kbd";
import useSearchBox from "../hooks/use-search-box";
import matchSearch from "../match-search";
import SearchResults, { type SearchResultsProps } from "./search-results";

interface SearchBoxProps {
  products: SearchResultsProps["products"];
}

export default function SearchBox({ products }: SearchBoxProps) {
  const { inputRef, isOpen, query, setQuery, open, close, focus, blur, visit } = useSearchBox();
  return (
    <Command
      filter={matchSearch}
      label="Cari halaman atau dagangan"
      className="group/search relative h-11 w-64 overflow-visible rounded-full p-0 max-lg:w-11 max-lg:focus-within:absolute max-lg:focus-within:inset-x-4 max-lg:focus-within:z-10 max-lg:focus-within:w-auto max-lg:focus-within:bg-background"
      onFocus={(event) => event.target === event.currentTarget && focus()}
      onKeyDown={(event) => event.key === "Escape" && blur()}
    >
      <CommandInput
        ref={inputRef}
        value={query}
        placeholder="Cari..."
        className="max-lg:not-focus:placeholder:text-transparent"
        onValueChange={setQuery}
        onFocus={open}
        onBlur={close}
      />
      <Kbd className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 group-focus-within/search:hidden max-lg:hidden">
        Ctrl K
      </Kbd>
      {isOpen && <SearchResults products={products} onVisit={visit} />}
    </Command>
  );
}

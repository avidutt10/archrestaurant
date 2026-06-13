"use client";

import Link from "next/link";
import { useState } from "react";

import { menuCategories, dietaryFilterOptions, type DietaryTag } from "@/data/menuData";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MenuItemCard } from "@/components/menu/menu-item-card";

export function MenuBrowser() {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].id);
  const [selectedTags, setSelectedTags] = useState<DietaryTag[]>([]);

  function toggleTag(tag: DietaryTag) {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((currentTag) => currentTag !== tag) : [...prev, tag],
    );
  }

  function filterItems<T extends { tags?: DietaryTag[] }>(items: T[]) {
    if (selectedTags.length === 0) {
      return items;
    }

    return items.filter((item) => selectedTags.every((tag) => item.tags?.includes(tag)));
  }

  return (
    <div className="relative">
      <div className="mb-6 flex flex-wrap gap-2">
        {dietaryFilterOptions.map((option) => {
          const isActive = selectedTags.includes(option.value);
          return (
            <button
              key={option.value}
              type="button"
              className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                isActive
                  ? "border-(--color-border) bg-(--color-cream) text-(--color-charcoal)"
                  : "border-[var(--color-border)] bg-white text-[var(--color-muted)] hover:border-[var(--color-clay)] hover:text-[var(--color-charcoal)]"
              }`}
              onClick={() => toggleTag(option.value)}
              aria-pressed={isActive}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_260px] lg:items-start">
        <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
          <TabsList className="w-full justify-start overflow-x-auto">
            {menuCategories.map((category) => (
              <TabsTrigger key={category.id} value={category.id}>
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {menuCategories.map((category) => {
            const filteredItems = filterItems(category.items);

            return (
              <TabsContent key={category.id} value={category.id}>
                <div className="mb-5">
                  <h2 className="font-[var(--font-heading)] text-3xl text-[var(--color-charcoal)]">
                    {category.name}
                  </h2>
                  <p className="mt-2 text-sm text-[var(--color-muted)]">{category.description}</p>
                </div>
                {filteredItems.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-[var(--color-border)] p-8 text-center text-sm text-[var(--color-muted)]">
                    No items match the selected dietary filters.
                  </div>
                ) : (
                  <div className="grid gap-4 md:grid-cols-2">
                    {filteredItems.map((item) => (
                      <MenuItemCard key={item.id} item={item} />
                    ))}
                  </div>
                )}
              </TabsContent>
            );
          })}
        </Tabs>

        <aside className="lg:sticky lg:top-28">
          <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 shadow-sm">
            <p className="font-[var(--font-heading)] text-2xl text-[var(--color-charcoal)]">
              Reserve Your Table
            </p>
            <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">
              Weekend seating fills quickly. Book now for the best availability.
            </p>
            <div className="mt-5 space-y-3">
              <Button asChild className="w-full">
                <Link href="/reservations">Book Now</Link>
              </Button>
              <Button asChild variant="secondary" className="w-full">
                <Link href="/contact">Contact Team</Link>
              </Button>
            </div>
          </div>
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-4 z-30 px-4 lg:hidden">
        <Button asChild className="w-full shadow-lg">
          <Link href="/reservations">Reserve a Table</Link>
        </Button>
      </div>
    </div>
  );
}

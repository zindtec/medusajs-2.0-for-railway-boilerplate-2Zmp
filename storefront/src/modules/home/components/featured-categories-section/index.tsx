"use client"

import LocalizedClientLink from "@modules/common/components/localized-client-link"

interface FeaturedCategory {
  name: string
  link: string
  image: string
}

const section1Categories: FeaturedCategory[] = [
  { name: "Necklaces", link: "/categories/necklaces", image: "/carousel/2.jpg" },
  { name: "Chains", link: "/categories/chains", image: "/carousel/5.jpg" },
  { name: "Bracelets", link: "/categories/bracelets", image: "/carousel/3.jpg" },
]

function CategoryCard({
  category,
  index,
}: {
  category: FeaturedCategory
  index: number
}) {
  return (
    <LocalizedClientLink
      href={category.link}
      className="group featured-category-card relative w-full block aspect-[3/2] min-w-0"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="relative h-full w-full rounded-[10px] border border-[var(--border)] bg-[var(--card)] overflow-hidden transition-all duration-500 hover:border-[var(--primary)]/50 hover:-translate-y-2">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${category.image})` }}
        />
        <div className="relative h-full p-8 pb-2.5 flex flex-col items-center justify-end space-y-4 text-sm">
          <div className="text-center space-y-1">
            <h3 className="text-[17px] font-semibold tracking-wide font-serif text-[var(--parchment)]">
              {category.name}
            </h3>
            <div className="h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-transparent via-[var(--primary)] to-transparent group-hover:via-[var(--parchment)] transition-all duration-500 mx-auto" />
          </div>
        </div>
      </div>
    </LocalizedClientLink>
  )
}

export function FeaturedCategoriesSection1() {
  return (
    <section className="featured-categories-section mt-0 lg:mt-[10px] pt-[7px] pb-[7px] px-[5px] md:pt-0 md:pb-0 md:px-0 bg-gradient-to-b from-[var(--background)] via-[var(--muted)]/30 to-[var(--background)]">
      <div className="w-full mx-0 px-0 content-container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-[8px] pt-[12px]">
          {section1Categories.map((category, index) => (
            <CategoryCard
              key={category.name}
              category={category}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

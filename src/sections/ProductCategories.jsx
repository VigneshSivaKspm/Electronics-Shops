import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import CategoryCard from '../components/CategoryCard';
import ProductFilter from '../components/ProductFilter';
import { PRODUCT_CATEGORIES } from '../data/categories';

const FILTER_GROUPS = [
  { id: 'all', label: 'All 12 Categories' },
  { id: 'personal', label: 'Personal & Computing' },
  { id: 'entertainment', label: 'TV, Audio & Gaming' },
  { id: 'appliances', label: 'Home Appliances' },
  { id: 'smart-acc', label: 'Smart Home & Accessories' },
];

const GROUP_MAP = {
  personal: ['smartphones', 'laptops', 'wearables'],
  entertainment: ['smart-tvs', 'audio', 'gaming'],
  appliances: ['refrigerators', 'washing-machines', 'air-conditioners', 'kitchen-appliances'],
  'smart-acc': ['smart-home', 'accessories'],
};

export default function ProductCategories({ selectedCategory, onSelectCategory }) {
  const [groupFilter, setGroupFilter] = useState('all');

  const visibleCategories =
    groupFilter === 'all'
      ? PRODUCT_CATEGORIES
      : PRODUCT_CATEGORIES.filter((cat) =>
          GROUP_MAP[groupFilter]?.includes(cat.id)
        );

  return (
    <section id="categories" className="leo-section bg-[#F8F9FC]">
      <div className="leo-container space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="12 Discovery Categories"
            title="Technology for Every Part of Your Life."
            description="Browse our structured demonstration showroom across smartphones, computing, home entertainment, appliances, smart living and practical accessories."
          />
          <ProductFilter
            options={FILTER_GROUPS}
            active={groupFilter}
            onChange={(val) => {
              setGroupFilter(val);
              onSelectCategory?.(null);
            }}
          />
        </div>

        {/* Controlled Bento Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {visibleCategories.map((category, idx) => (
            <CategoryCard
              key={category.id}
              category={category}
              index={idx}
              isSelected={selectedCategory === category.id}
              onSelect={(id) =>
                onSelectCategory?.(selectedCategory === id ? null : id)
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}

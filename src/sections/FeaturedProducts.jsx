import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import ProductFilter from '../components/ProductFilter';
import ProductCard from '../components/ProductCard';
import ProductDetailModal from '../components/ProductDetailModal';
import { FEATURED_PRODUCTS } from '../data/products';

const PRODUCT_FILTERS = [
  { id: 'all', label: 'All 10 Concepts' },
  { id: 'Personal Tech', label: 'Personal Tech' },
  { id: 'Computing', label: 'Computing & Gaming' },
  { id: 'Entertainment', label: 'TV & Audio' },
  { id: 'Home Appliances', label: 'Home Appliances' },
];

export default function FeaturedProducts() {
  const [activeGroup, setActiveGroup] = useState('all');
  const [modalProduct, setModalProduct] = useState(null);

  const filteredProducts =
    activeGroup === 'all'
      ? FEATURED_PRODUCTS
      : FEATURED_PRODUCTS.filter((p) => p.filterGroup === activeGroup);

  return (
    <section
      id="featured"
      className="leo-section bg-[#EDF1F7] border-y border-[#DCE2EC]"
    >
      <div className="leo-container space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Featured Electronics Collection"
            title="Discover the Devices Worth Exploring."
            description="Ten fictional product concepts created for demonstration purposes. Select View Specifications on any device to inspect illustrative specifications and usage scenarios."
          />
          <ProductFilter
            options={PRODUCT_FILTERS}
            active={activeGroup}
            onChange={setActiveGroup}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredProducts.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              index={idx}
              onOpenDetails={setModalProduct}
            />
          ))}
        </div>
      </div>

      <ProductDetailModal
        product={modalProduct}
        onClose={() => setModalProduct(null)}
      />
    </section>
  );
}

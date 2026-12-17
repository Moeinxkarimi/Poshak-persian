import { useEffect, useMemo, useState } from 'react';
import { AuthModal } from './components/AuthModal';
import { BestsellersGrid } from './components/BestsellersGrid';
import { BrandsSection } from './components/BrandsSection';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { CategoryCarousels } from './components/CategoryCarousels';
import { CategoryShortcuts } from './components/CategoryShortcuts';
import { CityModal } from './components/CityModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { InfoModal } from './components/InfoModal';
import { MobileBottomNav } from './components/MobileBottomNav';
import { PopularProducts, type SortOption } from './components/PopularProducts';
import { ProductModal } from './components/ProductModal';
import { PromoBanners } from './components/PromoBanners';
import { SpecialOffers } from './components/SpecialOffers';
import { PRODUCTS, type CategoryKey, type Product } from './data/catalog';

const CART_STORAGE_KEY = 'novakala_cart';
const CITY_STORAGE_KEY = 'novakala_city';
const USER_STORAGE_KEY = 'novakala_user';

function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = readStorage(CART_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) return [];
      // Support both legacy format { id, qty } from Stitch HTML and { product, qty }
      return parsed
        .map(
          (entry: {
            id?: number;
            product?: Product;
            qty?: number;
            selectedColor?: string;
          }): CartItem | null => {
            const product = entry.product
              ? PRODUCTS.find((p) => p.id === entry.product?.id)
              : PRODUCTS.find((p) => p.id === entry.id);
            if (!product) return null;
            return {
              product,
              qty:
                typeof entry.qty === 'number' && Number.isFinite(entry.qty) && entry.qty > 0
                  ? Math.floor(entry.qty)
                  : 1,
              selectedColor: entry.selectedColor ?? product.colors[0]?.name,
            };
          },
        )
        .filter((item): item is CartItem => item !== null);
    } catch {
      return [];
    }
  });

  const [selectedCity, setSelectedCity] = useState<string>(() => {
    return readStorage(CITY_STORAGE_KEY) || '';
  });

  const [userName, setUserName] = useState<string | null>(() => {
    return readStorage(USER_STORAGE_KEY);
  });

  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all');
  const [activeBrand, setActiveBrand] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('popular');

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCityModalOpen, setIsCityModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [infoTopic, setInfoTopic] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      if (selectedCity) {
        localStorage.setItem(CITY_STORAGE_KEY, selectedCity);
      }
    } catch {
      // Ignore storage errors
    }
  }, [selectedCity]);

  const handleLogin = (name: string) => {
    setUserName(name);
    try {
      localStorage.setItem(USER_STORAGE_KEY, name);
    } catch {
      // Ignore storage errors
    }
  };

  const handleLogout = () => {
    setUserName(null);
    try {
      localStorage.removeItem(USER_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleAddToCart = (product: Product, selectedColor?: string) => {
    const color = selectedColor ?? product.colors[0]?.name;
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.product.id === product.id && item.selectedColor === color,
      );
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.selectedColor === color
            ? { ...item, qty: item.qty + 1 }
            : item,
        );
      }
      return [...prev, { product, qty: 1, selectedColor: color }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQty = (productId: number, selectedColor: string | undefined, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.selectedColor === selectedColor
            ? { ...item, qty: item.qty + delta }
            : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  const handleRemoveItem = (productId: number, selectedColor: string | undefined) => {
    setCart((prev) =>
      prev.filter(
        (item) => item.product.id !== productId || item.selectedColor !== selectedColor,
      ),
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleResetFilters = () => {
    setActiveCategory('all');
    setActiveBrand(null);
    setSortBy('popular');
  };

  const filteredProducts = useMemo(() => {
    const list = PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === 'all' ||
        product.filterCategory === activeCategory ||
        product.category === activeCategory;
      const matchesBrand = !activeBrand || product.brand === activeBrand;
      return matchesCategory && matchesBrand;
    });

    const sorted = [...list];
    if (sortBy === 'cheapest') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'expensive') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'discount') {
      sorted.sort((a, b) => b.discount - a.discount);
    }
    return sorted;
  }, [activeCategory, activeBrand, sortBy]);

  const totalCartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      <Header
        selectedCity={selectedCity}
        userName={userName}
        cartCount={totalCartCount}
        onOpenCityModal={() => setIsCityModalOpen(true)}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onSelectProduct={setSelectedProduct}
        onResetFilters={handleResetFilters}
      />

      <main className="w-full max-w-7xl mx-auto px-4 md:px-6 py-6 space-y-8 pb-24 md:pb-12 flex-1">
        <HeroSlider onSelectCategory={(cat) => setActiveCategory(cat)} />

        <CategoryShortcuts
          activeCategory={activeCategory}
          onSelectCategory={(cat) =>
            setActiveCategory((prev) => (prev === cat ? 'all' : cat))
          }
        />

        <SpecialOffers
          onSelectProduct={setSelectedProduct}
          onAddToCart={handleAddToCart}
        />

        <PopularProducts
          products={filteredProducts}
          activeCategory={activeCategory}
          activeBrand={activeBrand}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onResetFilters={handleResetFilters}
          onSelectProduct={setSelectedProduct}
          onAddToCart={handleAddToCart}
        />

        <PromoBanners onSelectCategory={(cat) => setActiveCategory(cat)} />

        <BrandsSection activeBrand={activeBrand} onSelectBrand={setActiveBrand} />

        <CategoryCarousels
          onSelectProduct={setSelectedProduct}
          onSelectCategory={(cat) => setActiveCategory(cat)}
        />

        <BestsellersGrid onSelectProduct={setSelectedProduct} />
      </main>

      <Footer onOpenInfoModal={setInfoTopic} />

      <MobileBottomNav
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        selectedCity={selectedCity}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CityModal
        isOpen={isCityModalOpen}
        selectedCity={selectedCity}
        onSelectCity={setSelectedCity}
        onClose={() => setIsCityModalOpen(false)}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        userName={userName}
        onLogin={handleLogin}
        onLogout={handleLogout}
        onClose={() => setIsAuthModalOpen(false)}
      />

      <InfoModal topic={infoTopic} onClose={() => setInfoTopic(null)} />
    </div>
  );
}

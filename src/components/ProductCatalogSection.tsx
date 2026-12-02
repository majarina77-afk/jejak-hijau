import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Minus,
  Package,
  Plus,
  X,
} from 'lucide-react';
import {
  CHATBOT_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PRODUCTS,
  formatRupiah,
  type ProductCategory,
  type ProductItem,
} from '../data/content';
import { ResilientImage } from './ResilientImage';

const FILTER_TABS: { id: ProductCategory; label: string }[] = [
  { id: 'semua', label: 'Semua Produk' },
  { id: 'paket', label: 'Paket Hemat' },
  { id: 'dapur', label: 'Dapur' },
  { id: 'kamar-mandi', label: 'Kamar Mandi' },
];

export function ProductCatalogSection() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('semua');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(
    null
  );
  const [quantity, setQuantity] = useState(1);
  const [customerNote, setCustomerNote] = useState('');
  const [copied, setCopied] = useState(false);

  const filteredProducts =
    activeCategory === 'semua'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeCategory);

  const openModal = (product: ProductItem) => {
    setSelectedProduct(product);
    setQuantity(1);
    setCustomerNote('');
    setCopied(false);
  };

  const closeModal = () => {
    setSelectedProduct(null);
    setCopied(false);
  };

  useEffect(() => {
    if (!selectedProduct) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProduct]);

  const handleCopyOrder = async () => {
    if (!selectedProduct) return;
    const total = formatRupiah(selectedProduct.price * quantity);
    const noteLine = customerNote.trim()
      ? `\nCatatan: ${customerNote.trim()}`
      : '';
    const message = `Halo ${INSTAGRAM_HANDLE}, saya ingin pesan / tanya produk:\n- Produk: ${selectedProduct.name}\n- Jumlah: ${quantity} paket\n- Estimasi Total: ${total}${noteLine}`;

    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="produk"
      className="scroll-mt-20 bg-[#FAF8F3] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header + functional filter tabs */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-medium text-[#7F6248] sm:text-sm">
              <span>Katalog Produk Ramah Lingkungan</span>
              <span aria-hidden="true">·</span>
              <span>{INSTAGRAM_HANDLE}</span>
            </div>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.6rem)] font-medium leading-[1.18] tracking-tight text-[#1F2C24]">
              Perlengkapan Harian Minim Sampah untuk Rumah &amp; Aktivitasmu
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5E6D63]">
              Kurasi produk tahan lama dan bahan nabati yang siap menemani langkahmu
              ketika barang lama di rumah sudah saatnya diganti.
            </p>
          </div>

          {/* Functional segmented category filter */}
          <div
            role="tablist"
            aria-label="Filter kategori produk"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-xl border border-[#E7E1D3] bg-[#F3EFE6] p-1 lg:self-end"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 ${
                    isSelected
                      ? 'bg-white text-[#1F2C24] shadow-xs'
                      : 'text-[#5E6D63] hover:text-[#1F2C24]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean uniform 4-card product grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E7E1D3] bg-white transition-transform duration-150 hover:-translate-y-0.5"
            >
              {/* Product studio photography (uniform 4:3) */}
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3EFE6]">
                <ResilientImage
                  src={product.image}
                  alt={product.imageAlt}
                  fallbackTitle={product.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              {/* Uniform metadata & baseline-aligned footer */}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2 text-xs text-[#5E6D63]">
                  <span>{product.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className={product.isBestValue ? 'font-semibold text-[#3A5A46]' : ''}>
                    {product.itemCountLabel}
                  </span>
                </div>

                <h3 className="mt-2 font-sans text-base font-semibold leading-snug text-[#1F2C24]">
                  {product.name}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5E6D63]">
                  {product.shortDescription}
                </p>

                <div className="mt-5 border-t border-[#EFECE4] pt-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs text-[#5E6D63]">Harga paket</span>
                    <span className="font-sans text-lg font-bold tabular-nums text-[#1F2C24]">
                      {formatRupiah(product.price)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => openModal(product)}
                    className="mt-4 inline-flex w-full items-center justify-center whitespace-nowrap rounded-xl border border-[#3A5A46] bg-[#3A5A46] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#2C4636]"
                  >
                    Pesan / Tanya Produk
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Quiet shipping & plastic-free packaging note */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-[#E7E1D3] pt-6 text-xs text-[#5E6D63] sm:flex-row sm:items-center">
          <p>
            Semua pesanan {INSTAGRAM_HANDLE} dikemas tanpa plastik atau bubble wrap
            sintetis — menggunakan kertas sarang lebah &amp; kardus daur ulang.
          </p>
          <a
            href={CHATBOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-semibold text-[#3A5A46] underline-offset-4 hover:underline"
          >
            <span>Bingung pilih paket? Tanya AI Chatbot</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Interactive Product Inquiry & Order Modal */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F2C24]/55 p-4 backdrop-blur-xs sm:p-6"
          onClick={closeModal}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E7E1D3] bg-[#FAF8F3] shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E7E1D3] bg-white px-6 py-5">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#5E6D63]">
                  <span>{selectedProduct.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProduct.itemCountLabel}</span>
                </div>
                <h3
                  id="product-modal-title"
                  className="mt-1 font-display text-xl font-medium text-[#1F2C24] sm:text-2xl"
                >
                  {selectedProduct.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Tutup jendela detail produk"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E7E1D3] bg-[#FAF8F3] text-[#1F2C24] transition-colors hover:bg-[#F3EFE6]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Modal body */}
            <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-12">
              <div className="sm:col-span-5">
                <div className="aspect-[4/3] overflow-hidden rounded-xl border border-[#E7E1D3] bg-[#F3EFE6]">
                  <ResilientImage
                    src={selectedProduct.image}
                    alt={selectedProduct.imageAlt}
                    fallbackTitle={selectedProduct.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#E7E1D3] bg-white p-3.5 text-xs leading-relaxed text-[#3D4D43]">
                  <Package
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#7F6248]"
                    aria-hidden="true"
                  />
                  <span>{selectedProduct.ecoBenefit}</span>
                </div>
              </div>

              <div className="flex flex-col justify-between sm:col-span-7">
                <div>
                  <h4 className="font-sans text-xs font-semibold text-[#7F6248]">
                    Isi di dalam paket
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-sm text-[#3D4D43]">
                    {selectedProduct.includedItems.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#3A5A46]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Quantity & subtotal */}
                  <div className="mt-5 flex items-center justify-between gap-4 rounded-xl border border-[#E7E1D3] bg-white px-4 py-3">
                    <div>
                      <p className="text-xs text-[#5E6D63]">Jumlah paket</p>
                      <p className="mt-0.5 text-lg font-bold tabular-nums text-[#1F2C24]">
                        {formatRupiah(selectedProduct.price * quantity)}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Kurangi jumlah"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E7E1D3] bg-[#FAF8F3] text-[#1F2C24] transition-colors hover:bg-[#F3EFE6]"
                      >
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold tabular-nums text-[#1F2C24]">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                        aria-label="Tambah jumlah"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E7E1D3] bg-[#FAF8F3] text-[#1F2C24] transition-colors hover:bg-[#F3EFE6]"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Optional note */}
                  <div className="mt-4">
                    <label
                      htmlFor="product-inquiry-note"
                      className="block text-xs font-medium text-[#5E6D63]"
                    >
                      Catatan atau pertanyaan singkat (opsional)
                    </label>
                    <input
                      id="product-inquiry-note"
                      type="text"
                      value={customerNote}
                      onChange={(event) => setCustomerNote(event.target.value)}
                      placeholder="Contoh: Kirim ke Bandung, tanya stok minggu ini"
                      className="mt-1.5 w-full rounded-xl border border-[#D8D0C1] bg-white px-3.5 py-2.5 text-sm text-[#1F2C24] placeholder:text-[#8C968E] focus:border-[#3A5A46] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Modal actions */}
                <div className="mt-6 flex flex-col gap-2.5">
                  <a
                    href={CHATBOT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#3A5A46] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#2C4636]"
                  >
                    <span>Tanya &amp; Pesan via AI Chatbot</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={handleCopyOrder}
                      className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#D8D0C1] bg-white px-4 py-2.5 text-xs font-semibold text-[#1F2C24] transition-colors duration-150 hover:bg-[#F3EFE6]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#3A5A46]" aria-hidden="true" />
                          <span>Format Pesanan Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-[#7F6248]" aria-hidden="true" />
                          <span>Salin Format Pesanan</span>
                        </>
                      )}
                    </button>

                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#D8D0C1] bg-white px-4 py-2.5 text-xs font-semibold text-[#1F2C24] transition-colors duration-150 hover:bg-[#F3EFE6]"
                    >
                      <span>DM {INSTAGRAM_HANDLE}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

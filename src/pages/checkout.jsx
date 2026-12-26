import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaShieldAlt,
  FaTruck,
  FaTicketAlt,
  FaCheckCircle,
  FaCreditCard,
  FaQrcode,
  FaUniversity,
  FaWallet,
  FaMapMarkerAlt,
  FaUser,
  FaPhone,
  FaInfoCircle,
  FaChevronRight,
  FaBoxOpen,
  FaCheck,
  FaBolt,
  FaRocket,
  FaLock,
  FaTag,
  FaClock,
} from "react-icons/fa";
import SEO from "../components/SEO";
import { useCart } from "../contexts/CartContext";
import { useAppData } from "../contexts/AppDataContext";
import { PRODUCTS } from "../data/idolData";
import { ProductThumb } from "../components/MerchArtwork";

const COURIER_OPTIONS = [
  {
    id: "idol-priority",
    name: "Idol Express Priority",
    service: "Next Day Delivery + Hard Box Protection",
    etd: "1 - 2 Hari",
    price: 8.0,
    badge: "RECOMMENDED",
    Icon: FaBolt,
  },
  {
    id: "sicepat-best",
    name: "SiCepat BEST",
    service: "Layanan Kilat Nasional",
    etd: "1 Hari Kerja",
    price: 10.0,
    badge: "FASTEST",
    Icon: FaRocket,
  },
  {
    id: "jnt-regular",
    name: "J&T Express Regular",
    service: "Standar Ekspedisi Nasional",
    etd: "2 - 3 Hari",
    price: 5.0,
    badge: null,
    Icon: FaBoxOpen,
  },
  {
    id: "jne-reg",
    name: "JNE Regular Safe",
    service: "Asuransi Kerusakan Merchandise",
    etd: "2 - 4 Hari",
    price: 4.5,
    badge: null,
    Icon: FaShieldAlt,
  },
];

const AVAILABLE_PROMOS = [
  { code: "H5REVOLUTION", discountPercent: 15, desc: "Diskon 15% Official Merchandise" },
  { code: "IDOLFAN", discountFixed: 5.0, desc: "Potongan Langsung $5.00" },
  { code: "FREESHIP", freeShipping: true, desc: "Gratis Ongkos Kirim" },
];

const PAYMENT_METHODS = [
  {
    id: "qris",
    name: "QRIS Instant Pay",
    desc: "BCA, GoPay, OVO, ShopeePay, Dana, LinkAja",
    category: "Instant QR",
    icon: FaQrcode,
    fee: 0,
    tag: "INSTANT",
  },
  {
    id: "bca_va",
    name: "BCA Virtual Account",
    desc: "Verifikasi Otomatis 24 Jam",
    category: "Virtual Account",
    icon: FaUniversity,
    fee: 0.5,
    tag: "AUTO CHECK",
  },
  {
    id: "mandiri_va",
    name: "Mandiri Virtual Account",
    desc: "Transfer via Livin by Mandiri / ATM",
    category: "Virtual Account",
    icon: FaUniversity,
    fee: 0.5,
    tag: null,
  },
  {
    id: "credit_card",
    name: "Credit / Debit Card",
    desc: "Visa, Mastercard, JCB Secure",
    category: "Card Payment",
    icon: FaCreditCard,
    fee: 1.0,
    tag: "SECURE",
  },
  {
    id: "idol_wallet",
    name: "H5 Idol Fan Wallet",
    desc: "Saldo Member Resmi H5-Revolution",
    category: "Fan Club",
    icon: FaWallet,
    fee: 0,
    tag: "BONUS POINTS",
  },
];

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, cartTotal } = useCart();
  const { defaultAddress, user, createOrder } = useAppData();

  const [demoItems] = useState([
    { ...PRODUCTS[0], quantity: 1, variant: "Bluetooth Sync Stage Edition" },
    { ...PRODUCTS[1], quantity: 1, variant: "Limited Photobook Edition" },
  ]);

  const activeItems = cartItems.length > 0 ? cartItems : demoItems;
  const isDemo = cartItems.length === 0;

  const [recipientName, setRecipientName] = useState(
    defaultAddress?.recipientName || user?.name || "Reza Pratama"
  );
  const [phone, setPhone] = useState(defaultAddress?.phone || "081298765432");
  const [email, setEmail] = useState(user?.email || "fan@h5revolution.id");
  const [address, setAddress] = useState(
    defaultAddress?.fullAddress || "Jl. Sudirman No. 45, Apartemen Senayan City Tower A Lt. 12"
  );
  const [city, setCity] = useState(defaultAddress?.city || "Jakarta Pusat, DKI Jakarta");
  const [postalCode, setPostalCode] = useState(defaultAddress?.postalCode || "10270");
  const [courierNotes, setCourierNotes] = useState(
    defaultAddress?.notes || "Packing double bubble wrap untuk photocard"
  );

  const [selectedCourier, setSelectedCourier] = useState(COURIER_OPTIONS[0]);
  const [selectedPayment, setSelectedPayment] = useState(PAYMENT_METHODS[0]);

  const [voucherCodeInput, setVoucherCodeInput] = useState("H5REVOLUTION");
  const [appliedPromo, setAppliedPromo] = useState(AVAILABLE_PROMOS[0]);
  const [voucherError, setVoucherError] = useState("");
  const [voucherSuccess, setVoucherSuccess] = useState("Voucher H5REVOLUTION berhasil digunakan.");

  const [includeInsurance, setIncludeInsurance] = useState(true);

  const parsePrice = (priceStr) => {
    if (typeof priceStr === "number") return priceStr;
    const clean = priceStr.toString().replace(/[^0-9.-]+/g, "");
    return parseFloat(clean) || 0;
  };

  const rawSubtotal = isDemo
    ? demoItems.reduce((acc, item) => acc + parsePrice(item.price) * item.quantity, 0)
    : cartTotal;

  const shippingCost = appliedPromo?.freeShipping ? 0 : selectedCourier.price;

  let discountAmount = 0;
  if (appliedPromo) {
    if (appliedPromo.discountPercent) {
      discountAmount = (rawSubtotal * appliedPromo.discountPercent) / 100;
    } else if (appliedPromo.discountFixed) {
      discountAmount = appliedPromo.discountFixed;
    } else if (appliedPromo.freeShipping) {
      discountAmount = selectedCourier.price;
    }
  }

  const insuranceFee = includeInsurance ? 1.0 : 0;
  const paymentFee = selectedPayment.fee || 0;
  const finalTotal = Math.max(
    0,
    rawSubtotal + shippingCost - (appliedPromo?.freeShipping ? 0 : discountAmount) + insuranceFee + paymentFee
  );

  const handleApplyVoucher = (codeToApply) => {
    const targetCode = (codeToApply || voucherCodeInput).trim().toUpperCase();
    const found = AVAILABLE_PROMOS.find((p) => p.code === targetCode);
    if (found) {
      setAppliedPromo(found);
      setVoucherSuccess(`Voucher ${found.code} aktif (${found.desc})`);
      setVoucherError("");
    } else {
      setVoucherError("Kode voucher tidak valid atau sudah kedaluwarsa.");
      setVoucherSuccess("");
    }
  };

  const handleProceedToPayment = (e) => {
    e.preventDefault();
    if (!recipientName || !phone || !address || !city) {
      alert("Harap lengkapi semua data pengiriman.");
      return;
    }

    const orderId = `H5-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder = {
      orderId,
      orderDate: new Date().toISOString(),
      items: activeItems,
      shippingAddress: {
        name: recipientName,
        phone,
        email,
        address,
        city,
        postalCode,
        notes: courierNotes,
      },
      courier: {
        id: selectedCourier.id,
        name: selectedCourier.name,
        etd: selectedCourier.etd,
        price: selectedCourier.price,
      },
      paymentMethod: {
        id: selectedPayment.id,
        name: selectedPayment.name,
        category: selectedPayment.category,
        fee: selectedPayment.fee,
      },
      pricing: {
        subtotal: rawSubtotal,
        shipping: shippingCost,
        discount: discountAmount,
        insurance: insuranceFee,
        paymentFee,
        total: finalTotal,
      },
      appliedPromo: appliedPromo ? appliedPromo.code : null,
      status: "WAITING_PAYMENT",
      estimatedDelivery: selectedCourier.etd,
      trackingNumber: `H5EX${Math.floor(1000000000 + Math.random() * 9000000000)}ID`,
    };

    createOrder(newOrder);
    localStorage.setItem("h5-current-order", JSON.stringify(newOrder));

    navigate(`/order-payment/${orderId}`, { state: { order: newOrder } });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] text-zinc-900 dark:text-zinc-100 pt-24 pb-20 font-inter">
      <SEO title="Checkout Official Merchandise" description="Selesaikan pesanan merchandise resmi H5-Revolution." />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Stepper */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <Link
              to="/shop"
              className="w-9 h-9 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 flex items-center justify-center transition-colors"
            >
              <FaArrowLeft size={13} />
            </Link>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold">
                OFFICIAL H5 STORE CHECKOUT
              </span>
              <h1 className="text-2xl sm:text-3xl font-black font-outfit uppercase tracking-tight">
                Selesaikan <span className="text-idol">Pesanan</span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 px-3.5 py-2 rounded-full text-xs self-start sm:self-auto">
            <span className="text-zinc-400 font-mono">1. Keranjang</span>
            <FaChevronRight size={9} className="text-zinc-400" />
            <span className="px-2.5 py-0.5 rounded-full bg-zinc-950 dark:bg-amber-400 text-amber-400 dark:text-zinc-950 font-black text-[11px]">
              2. Checkout
            </span>
            <FaChevronRight size={9} className="text-zinc-400" />
            <span className="text-zinc-400 font-mono">3. Pembayaran</span>
            <FaChevronRight size={9} className="text-zinc-400" />
            <span className="text-zinc-400 font-mono">4. Pengiriman</span>
          </div>
        </div>

        {isDemo && (
          <div className="mb-6 p-4 rounded-2xl bg-amber-50 dark:bg-amber-400/10 border border-amber-200 dark:border-amber-400/30 flex items-start gap-3">
            <FaInfoCircle className="text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" size={16} />
            <div className="text-xs">
              <p className="font-bold text-amber-900 dark:text-amber-300">Mode Simulasi Checkout</p>
              <p className="text-amber-800/80 dark:text-zinc-300 mt-0.5">
                Keranjang Anda saat ini kosong, sehingga contoh item resmi ditampilkan agar Anda dapat menguji seluruh alur pembayaran hingga pelacakan kurir.
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleProceedToPayment} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-7 space-y-6">
            {/* Shipping Address */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-zinc-100 dark:border-zinc-800">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-400/10 text-amber-700 dark:text-amber-400 flex items-center justify-center">
                    <FaMapMarkerAlt size={14} />
                  </div>
                  <div>
                    <h2 className="text-base font-black font-outfit uppercase tracking-wider">
                      Alamat Pengiriman
                    </h2>
                    <p className="text-xs text-zinc-500">Tujuan pengiriman merchandise resmi Anda</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300 font-bold">
                  VERIFIED
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-zinc-500 uppercase tracking-wider mb-1.5">
                    Nama Penerima
                  </label>
                  <div className="relative">
                    <FaUser className="absolute left-3.5 top-3.5 text-zinc-400" size={12} />
                    <input
                      type="text"
                      required
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      className="w-full bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl pl-9 pr-3 py-2.5 text-xs focus:border-amber-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-zinc-500 uppercase tracking-wider mb-1.5">
                    Nomor WhatsApp / HP
                  </label>
                  <div className="relative">
                    <FaPhone className="absolute left-3.5 top-3.5 text-zinc-400" size={12} />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl pl-9 pr-3 py-2.5 text-xs font-mono focus:border-amber-500 outline-none"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold text-zinc-500 uppercase tracking-wider mb-1.5">
                    Email Konfirmasi &amp; Invoice
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs focus:border-amber-500 outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold text-zinc-500 uppercase tracking-wider mb-1.5">
                    Alamat Lengkap
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-3 text-xs focus:border-amber-500 outline-none resize-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-zinc-500 uppercase tracking-wider mb-1.5">
                    Kota &amp; Provinsi
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs focus:border-amber-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-zinc-500 uppercase tracking-wider mb-1.5">
                    Kode Pos
                  </label>
                  <input
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="w-full bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs font-mono focus:border-amber-500 outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold text-zinc-500 uppercase tracking-wider mb-1.5">
                    Catatan Kurir (Opsional)
                  </label>
                  <input
                    type="text"
                    value={courierNotes}
                    onChange={(e) => setCourierNotes(e.target.value)}
                    className="w-full bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs focus:border-amber-500 outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Courier Selection */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-zinc-100 dark:border-zinc-800">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-400/10 text-amber-700 dark:text-amber-400 flex items-center justify-center">
                    <FaTruck size={14} />
                  </div>
                  <div>
                    <h2 className="text-base font-black font-outfit uppercase tracking-wider">
                      Opsi Ekspedisi
                    </h2>
                    <p className="text-xs text-zinc-500">Pilih kecepatan pengiriman paket</p>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-zinc-500">{COURIER_OPTIONS.length} Opsi</span>
              </div>

              <div className="space-y-3">
                {COURIER_OPTIONS.map((courier) => {
                  const isSelected = selectedCourier.id === courier.id;
                  const CourierIcon = courier.Icon;
                  return (
                    <div
                      key={courier.id}
                      onClick={() => setSelectedCourier(courier)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                        isSelected
                          ? "bg-amber-50/70 dark:bg-amber-400/10 border-amber-500"
                          : "bg-[#FAF8F3] dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:border-amber-400"
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-xl bg-white dark:bg-zinc-800 flex items-center justify-center text-amber-600 dark:text-amber-400 border border-zinc-200 dark:border-zinc-700 shrink-0">
                          <CourierIcon size={15} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-bold text-xs sm:text-sm">{courier.name}</span>
                            {courier.badge && (
                              <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-zinc-950 text-amber-400 font-bold">
                                {courier.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-zinc-500">{courier.service}</p>
                          <span className="text-[10px] font-mono text-zinc-500 inline-flex items-center gap-1 mt-0.5">
                            <FaClock size={9} /> Estimasi: <strong className="text-zinc-800 dark:text-zinc-200">{courier.etd}</strong>
                          </span>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="font-mono font-black text-sm text-amber-600 dark:text-amber-400">
                          {appliedPromo?.freeShipping ? (
                            <span className="flex items-center gap-1.5 justify-end">
                              <s className="text-zinc-400 text-xs">${courier.price.toFixed(2)}</s>
                              <span className="text-emerald-600 text-xs">GRATIS</span>
                            </span>
                          ) : (
                            `$${courier.price.toFixed(2)}`
                          )}
                        </span>
                        <div className="mt-1 flex justify-end">
                          <div
                            className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                              isSelected ? "border-amber-500 bg-amber-500 text-white" : "border-zinc-300 dark:border-zinc-600"
                            }`}
                          >
                            {isSelected && <FaCheck size={8} />}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-3">
                <label className="flex items-center gap-2.5 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeInsurance}
                    onChange={(e) => setIncludeInsurance(e.target.checked)}
                    className="w-4 h-4 rounded accent-amber-500 cursor-pointer"
                  />
                  <span>
                    <strong>Idol Safe Armor™</strong> (Asuransi &amp; Hard Box pelindung)
                  </span>
                </label>
                <span className="font-mono text-xs text-amber-600 dark:text-amber-400 font-bold shrink-0">+$1.00</span>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-zinc-100 dark:border-zinc-800">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-400/10 text-amber-700 dark:text-amber-400 flex items-center justify-center">
                    <FaCreditCard size={14} />
                  </div>
                  <div>
                    <h2 className="text-base font-black font-outfit uppercase tracking-wider">
                      Metode Pembayaran
                    </h2>
                    <p className="text-xs text-zinc-500">Transaksi terenkripsi SSL 256-Bit</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-emerald-600 dark:text-emerald-400 font-mono font-bold">
                  <FaShieldAlt size={11} /> SECURE
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PAYMENT_METHODS.map((method) => {
                  const Icon = method.icon;
                  const isSelected = selectedPayment.id === method.id;
                  return (
                    <div
                      key={method.id}
                      onClick={() => setSelectedPayment(method)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? "bg-amber-50/70 dark:bg-amber-400/10 border-amber-500"
                          : "bg-[#FAF8F3] dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:border-amber-400"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="w-9 h-9 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-amber-600 dark:text-amber-400">
                          <Icon size={15} />
                        </div>
                        {method.tag && (
                          <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-bold border border-emerald-200 dark:border-emerald-500/30">
                            {method.tag}
                          </span>
                        )}
                      </div>
                      <div>
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-xs">{method.name}</h4>
                          <div
                            className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                              isSelected ? "border-amber-500 bg-amber-500 text-white" : "border-zinc-300"
                            }`}
                          >
                            {isSelected && <FaCheck size={7} />}
                          </div>
                        </div>
                        <p className="text-[10px] text-zinc-500 mt-1 line-clamp-1">{method.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-5">
            <div className="p-6 rounded-3xl bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 shadow-sm lg:sticky lg:top-24">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-zinc-100 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <FaBoxOpen className="text-amber-500" size={15} />
                  <h3 className="text-sm font-black font-outfit uppercase tracking-wider">
                    Ringkasan Item ({activeItems.length})
                  </h3>
                </div>
                <Link to="/shop" className="text-[11px] font-mono font-bold text-amber-600 dark:text-amber-400 hover:underline">
                  + Tambah Item
                </Link>
              </div>

              <div className="space-y-3 max-h-60 overflow-y-auto no-scrollbar mb-5">
                {activeItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                  >
                    <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-zinc-200 dark:border-zinc-700">
                      <ProductThumb item={item} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold truncate">{item.name}</h4>
                      {item.variant && <p className="text-[10px] text-amber-600 dark:text-amber-400 truncate">{item.variant}</p>}
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-[11px] font-mono text-zinc-500">Qty: {item.quantity}</span>
                        <span className="font-mono font-bold text-xs">{item.price}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Voucher */}
              <div className="mb-5 pb-5 border-b border-zinc-100 dark:border-zinc-800">
                <label className="block text-[11px] font-bold text-zinc-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <FaTicketAlt className="text-amber-500" size={11} /> Kode Promo Fans
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={voucherCodeInput}
                    onChange={(e) => setVoucherCodeInput(e.target.value.toUpperCase())}
                    placeholder="KODE VOUCHER"
                    className="flex-1 bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3.5 py-2 text-xs font-mono uppercase focus:border-amber-500 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleApplyVoucher()}
                    className="px-4 py-2 bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Pakai
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-2.5">
                  {AVAILABLE_PROMOS.map((promo) => (
                    <button
                      type="button"
                      key={promo.code}
                      onClick={() => {
                        setVoucherCodeInput(promo.code);
                        handleApplyVoucher(promo.code);
                      }}
                      className={`text-[10px] font-mono px-2.5 py-1 rounded-lg border flex items-center gap-1 transition-colors cursor-pointer ${
                        appliedPromo?.code === promo.code
                          ? "bg-amber-100 dark:bg-amber-400/20 border-amber-500 text-amber-900 dark:text-amber-300 font-bold"
                          : "bg-[#FAF8F3] dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-500"
                      }`}
                    >
                      <FaTag size={8} /> {promo.code}
                    </button>
                  ))}
                </div>

                {voucherSuccess && (
                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-2 font-medium flex items-center gap-1">
                    <FaCheckCircle size={10} /> {voucherSuccess}
                  </p>
                )}
                {voucherError && <p className="text-[11px] text-rose-600 mt-2 font-medium">{voucherError}</p>}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2 text-xs pb-4 border-b border-zinc-100 dark:border-zinc-800">
                <div className="flex justify-between text-zinc-500">
                  <span>Subtotal Produk</span>
                  <span className="font-mono font-bold text-zinc-900 dark:text-white">${rawSubtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-zinc-500">
                  <span>Ongkos Kirim ({selectedCourier.name})</span>
                  <span className="font-mono font-bold text-zinc-900 dark:text-white">
                    {appliedPromo?.freeShipping ? "GRATIS" : `$${selectedCourier.price.toFixed(2)}`}
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-bold">
                    <span>Diskon ({appliedPromo?.code})</span>
                    <span className="font-mono">-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                {includeInsurance && (
                  <div className="flex justify-between text-zinc-500">
                    <span>Idol Safe Armor™</span>
                    <span className="font-mono text-zinc-900 dark:text-white">+$1.00</span>
                  </div>
                )}
                {paymentFee > 0 && (
                  <div className="flex justify-between text-zinc-500">
                    <span>Biaya Layanan</span>
                    <span className="font-mono text-zinc-900 dark:text-white">+${paymentFee.toFixed(2)}</span>
                  </div>
                )}
              </div>

              <div className="py-4 flex justify-between items-center">
                <div>
                  <span className="text-xs text-zinc-400 font-bold uppercase tracking-wider block">Total Tagihan</span>
                  <span className="text-[11px] text-zinc-500 font-mono">Termasuk pajak resmi</span>
                </div>
                <span className="text-2xl font-black font-mono text-amber-600 dark:text-amber-400">
                  ${finalTotal.toFixed(2)}
                </span>
              </div>

              <button
                type="submit"
                className="shimmer-btn w-full py-4 rounded-xl bg-zinc-950 hover:bg-zinc-800 dark:bg-amber-400 dark:hover:bg-amber-300 text-white dark:text-zinc-950 font-black text-xs uppercase tracking-[0.18em] flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <span>Lanjut ke Pembayaran</span>
                <FaChevronRight size={11} />
              </button>

              <div className="mt-4 flex items-center justify-center gap-3 text-[10px] text-zinc-400 font-mono uppercase">
                <span className="flex items-center gap-1"><FaLock size={9} /> 256-Bit SSL</span>
                <span>•</span>
                <span className="flex items-center gap-1"><FaShieldAlt size={9} /> Official Guarantee</span>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;

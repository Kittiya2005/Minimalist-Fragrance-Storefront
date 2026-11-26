const FRAGRANCES = [
  {
    id: "fig-cedar",
    code: "NO. 01",
    shortName: "Velour Fig & Cedar",
    title: "01 — Velour Fig & Cedar",
    subtitle: "WOODY GREEN • UNISEX",
    badge: "EXTRAIT DE PARFUM • 22% OIL",
    swatch: "#c7b89c",
    bgGradient: "linear-gradient(160deg, #ece7dc 0%, #dcd4c3 100%)",
    desc: "ความละมุนของใบมะเดื่อสดและผลฟิกสุกฉ่ำ ผสานความอบอุ่นของไม้ซีดาร์เวอร์จิเนียและไวท์มัสก์ ให้ความรู้สึกสงบ เรียบหรู เหมือนแสงแดดอ่อนยามเช้าในห้องสมุดไม้เก่า",
    topNotes: "Green Fig Leaf, Bergamot Zest, Crushed Cardamom",
    heartNotes: "Ripe Black Fig, Iris Root, White Tea",
    baseNotes: "Virginia Cedarwood, Creamy Sandalwood, Skin Musk",
    longevity: "ติดทนบนผิวประมาณ 6–8 ชั่วโมง เหมาะกับทุกวันทั้งทำงานในห้องแอร์และเดินเล่นช่วงบ่ายแก่ๆ",
    sillageSummary: "กลิ่นฟุ้งละมุนระยะใกล้ (Intimate to Moderate Sillage) ไม่รบกวนคนรอบข้าง เหมาะกับไลฟ์สไตล์มินิมอล",
    prices: {
      "30ml": 1990,
      "50ml": 2890,
      "100ml": 4190
    }
  },
  {
    id: "linen-tea",
    code: "NO. 02",
    shortName: "Linen & White Tea",
    title: "02 — Linen & White Tea",
    subtitle: "FRESH MUSK • DAILY CLEAN",
    badge: "EAU DE PARFUM • 18% OIL",
    swatch: "#d6dfd8",
    bgGradient: "linear-gradient(160deg, #e7ece8 0%, #d4ddd7 100%)",
    desc: "กลิ่นสะอาดโปร่งสบายของใบชาขาว ช่อดอกเนโรลี และผ้าลินินสีขาวที่เพิ่งตากลมยามเช้า ให้ความรู้สึกสดชื่น เบาสบาย เหมือนอาบน้ำเสร็จใหม่ๆ ตลอดทั้งวัน",
    topNotes: "Silver Needle Tea, Neroli Blossom, Pear Dew",
    heartNotes: "Crisp Linen Accord, Lily of the Valley, Jasmine",
    baseNotes: "Clean White Musk, Ambrette Seed, Blond Woods",
    longevity: "ติดทนบนผิวประมาณ 5–7 ชั่วโมง เป็นกลิ่นที่หยิบใช้ได้ง่ายที่สุดในทุกฤดูของประเทศไทย",
    sillageSummary: "กลิ่นโปร่งสะอาด สดชื่นทันทีที่ฉีด ให้ความรู้สึกผ่อนคลายและเป็นมิตรตั้งแต่แรกสัมผัส",
    prices: {
      "30ml": 1890,
      "50ml": 2690,
      "100ml": 3890
    }
  },
  {
    id: "amber-vetiver",
    code: "NO. 03",
    shortName: "Smoked Amber & Vetiver",
    title: "03 — Smoked Amber & Vetiver",
    subtitle: "AMBER WOODY • EVENING & COOL",
    badge: "EXTRAIT DE PARFUM • 25% OIL",
    swatch: "#b89572",
    bgGradient: "linear-gradient(160deg, #eadfd3 0%, #d8c3ae 100%)",
    desc: "มิติความอบอุ่นลึกซึ้งของหญ้าแฝกหอม อำพันทอง และกลิ่นควันไม้บางๆ ที่นุ่มนวล มีเสน่ห์สุขุมน่าค้นหา เหมาะสำหรับมื้อค่ำ งานกลางคืน หรือวันที่อยากเพิ่มความมั่นใจ",
    topNotes: "Pink Peppercorn, Elemi Resin, Mandarin",
    heartNotes: "Haitian Vetiver, Roasted Tonka, Cypriol",
    baseNotes: "Golden Amber, Smoked Cedar, Benzoin",
    longevity: "ติดทนยาวนาน 8–10 ชั่วโมง ยิ่งโดนความอุ่นของผิว กลิ่นอำพันและไม้หอมจะยิ่งนุ่มลึก",
    sillageSummary: "กลิ่นมีมิติและทิ้งรอยกลิ่น (Trail) ที่ชัดเจนแต่ยังคงความนุ่มนวลสไตล์ Modern Atelier",
    prices: {
      "30ml": 2150,
      "50ml": 3090,
      "100ml": 4490
    }
  }
];

const SIZES = [
  { key: "30ml", label: "30 ml", sub: "พกพาสะดวก", flOz: "1.0 FL. OZ." },
  { key: "50ml", label: "50 ml", sub: "ยอดนิยม", flOz: "1.7 FL. OZ." },
  { key: "100ml", label: "100 ml", sub: "คุ้มค่าสุด", flOz: "3.4 FL. OZ." }
];

const FREE_SHIPPING_THRESHOLD = 2500;

let state = {
  selectedFragranceId: FRAGRANCES[0].id,
  selectedSize: "50ml",
  quantity: 1,
  galleryView: "bottle",
  cart: []
};

const formatTHB = (num) => "฿" + Number(num).toLocaleString("th-TH");

const getActiveFragrance = () =>
  FRAGRANCES.find((f) => f.id === state.selectedFragranceId) || FRAGRANCES[0];

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function renderProductDetail() {
  const frag = getActiveFragrance();
  const sizeObj = SIZES.find((s) => s.key === state.selectedSize) || SIZES[1];
  const unitPrice = frag.prices[state.selectedSize];
  const totalSelectionPrice = unitPrice * state.quantity;

  document.getElementById("breadcrumbTitle").textContent = frag.title;
  document.getElementById("productSubtitle").textContent = frag.subtitle;
  document.getElementById("productTitle").textContent = frag.title;
  document.getElementById("productPrice").textContent = formatTHB(unitPrice);
  document.getElementById("productDesc").textContent = frag.desc;
  document.getElementById("selectedVariantLabel").textContent = frag.shortName;
  document.getElementById("selectedSizeLabel").textContent = sizeObj.label;
  document.getElementById("qtyValue").textContent = state.quantity;
  document.getElementById("addBtnPrice").textContent = "• " + formatTHB(totalSelectionPrice);

  document.getElementById("topNotes").textContent = frag.topNotes;
  document.getElementById("heartNotes").textContent = frag.heartNotes;
  document.getElementById("baseNotes").textContent = frag.baseNotes;
  document.getElementById("longevityText").textContent = frag.longevity;

  // Bottle visual
  const frame = document.getElementById("mainVisualFrame");
  frame.style.background = frag.bgGradient;
  document.getElementById("visualTag").textContent = frag.badge;
  document.getElementById("bottleLiquid").style.setProperty("--liquid-color", frag.swatch);
  document.getElementById("labelCode").textContent = frag.code;
  document.getElementById("labelName").textContent = frag.shortName.toUpperCase();
  document.getElementById("labelVol").textContent = `${sizeObj.label.toUpperCase()} / ${sizeObj.flOz}`;

  // Gallery mode overlay
  frame.classList.remove("mode-notes", "mode-mood");
  const existingOverlay = frame.querySelector(".visual-overlay-card");
  if (existingOverlay) existingOverlay.remove();

  if (state.galleryView === "notes") {
    frame.classList.add("mode-notes");
    const overlay = document.createElement("div");
    overlay.className = "visual-overlay-card";
    overlay.innerHTML = `
      <span class="eyebrow">SCENT PYRAMID</span>
      <h4>${frag.shortName}</h4>
      <p><strong>Top:</strong> ${frag.topNotes}</p>
      <p><strong>Heart:</strong> ${frag.heartNotes}</p>
      <p><strong>Base:</strong> ${frag.baseNotes}</p>
    `;
    frame.appendChild(overlay);
  } else if (state.galleryView === "mood") {
    frame.classList.add("mode-mood");
    const overlay = document.createElement("div");
    overlay.className = "visual-overlay-card";
    overlay.innerHTML = `
      <span class="eyebrow">WEAR &amp; ATMOSPHERE</span>
      <h4>${frag.title}</h4>
      <p>${frag.sillageSummary}</p>
      <p>${frag.longevity}</p>
    `;
    frame.appendChild(overlay);
  }

  document.querySelectorAll(".thumb-card").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === state.galleryView);
  });

  // Variant chips
  const variantGrid = document.getElementById("variantGrid");
  variantGrid.innerHTML = "";
  FRAGRANCES.forEach((item) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "variant-chip" + (item.id === frag.id ? " active" : "");
    chip.innerHTML = `
      <span class="swatch-dot" style="background:${item.swatch}"></span>
      <span class="variant-chip-name">${item.shortName}</span>
    `;
    chip.addEventListener("click", () => {
      state.selectedFragranceId = item.id;
      state.quantity = 1;
      renderProductDetail();
    });
    variantGrid.appendChild(chip);
  });

  // Size buttons
  const sizeGrid = document.getElementById("sizeGrid");
  sizeGrid.innerHTML = "";
  SIZES.forEach((sz) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "size-btn" + (sz.key === state.selectedSize ? " active" : "");
    btn.innerHTML = `
      <span class="size-vol">${sz.label}</span>
      <span class="size-sub">${sz.sub} • ${formatTHB(frag.prices[sz.key])}</span>
    `;
    btn.addEventListener("click", () => {
      state.selectedSize = sz.key;
      renderProductDetail();
    });
    sizeGrid.appendChild(btn);
  });
}

function renderCollection() {
  const grid = document.getElementById("collectionGrid");
  grid.innerHTML = "";

  FRAGRANCES.forEach((frag) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="card-thumb" style="background:${frag.bgGradient}">
        <div class="mini-bottle" style="background:${frag.swatch}">
          <span>${frag.code}</span>
        </div>
      </div>
      <div class="card-body">
        <div class="card-top">
          <h3 class="card-title">${frag.title}</h3>
          <span class="card-price">${formatTHB(frag.prices["50ml"])}</span>
        </div>
        <p class="card-notes">${frag.topNotes} • ${frag.baseNotes}</p>
        <div class="card-actions">
          <button type="button" class="btn-outline" data-select="${frag.id}">เลือกกลิ่นนี้</button>
          <button type="button" class="btn-dark-sm" data-quick-add="${frag.id}">+ ตะกร้า (50ml)</button>
        </div>
      </div>
    `;

    card.querySelector("[data-select]").addEventListener("click", () => {
      state.selectedFragranceId = frag.id;
      state.galleryView = "bottle";
      renderProductDetail();
      document.getElementById("product-showcase").scrollIntoView({ behavior: "smooth" });
    });

    card.querySelector("[data-quick-add]").addEventListener("click", () => {
      addToCart(frag.id, "50ml", 1);
      openCart();
    });

    grid.appendChild(card);
  });
}

function addToCart(fragranceId, sizeKey, qty) {
  const frag = FRAGRANCES.find((f) => f.id === fragranceId);
  if (!frag) return;
  const price = frag.prices[sizeKey];
  const existing = state.cart.find((item) => item.id === fragranceId && item.size === sizeKey);

  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({
      id: fragranceId,
      name: frag.title,
      size: sizeKey,
      price,
      qty
    });
  }

  renderCart();
  showToast(`เพิ่ม ${frag.shortName} (${sizeKey}) ลงตะกร้าแล้ว`);
}

function updateCartItemQty(index, delta) {
  const item = state.cart[index];
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart.splice(index, 1);
  }
  renderCart();
}

function renderCart() {
  const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  document.getElementById("cartCount").textContent = totalCount;
  document.getElementById("drawerItemCount").textContent = totalCount;
  document.getElementById("cartSubtotal").textContent = formatTHB(subtotal);

  // Free shipping bar
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  document.getElementById("shippingFill").style.width = pct + "%";
  document.getElementById("shippingText").textContent =
    remaining === 0
      ? "คุณได้รับสิทธิ์ส่งฟรีทั่วประเทศแล้ว"
      : `สั่งซื้อเพิ่มอีก ${formatTHB(remaining)} เพื่อรับสิทธิ์ส่งฟรีทั่วประเทศ`;

  const container = document.getElementById("cartItemsContainer");
  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart">
        <p>ยังไม่มีน้ำหอมในตะกร้า</p>
        <p style="font-size:12.5px;">เลือกกลิ่นและขนาดขวดที่ชอบเพื่อเริ่มต้นได้เลย</p>
      </div>
    `;
    return;
  }

  container.innerHTML = "";
  state.cart.forEach((item, idx) => {
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div>
        <div class="cart-item-title">${item.name}</div>
        <div class="cart-item-meta">ขนาด ${item.size} • ${formatTHB(item.price)} / ขวด</div>
        <div class="cart-item-price">${formatTHB(item.price * item.qty)}</div>
      </div>
      <div class="cart-item-actions">
        <button type="button" class="remove-link" data-remove="${idx}">ลบ</button>
        <div class="mini-qty">
          <button type="button" data-dec="${idx}">−</button>
          <span>${item.qty}</span>
          <button type="button" data-inc="${idx}">+</button>
        </div>
      </div>
    `;

    row.querySelector("[data-remove]").addEventListener("click", () => {
      state.cart.splice(idx, 1);
      renderCart();
    });
    row.querySelector("[data-dec]").addEventListener("click", () => updateCartItemQty(idx, -1));
    row.querySelector("[data-inc]").addEventListener("click", () => updateCartItemQty(idx, 1));

    container.appendChild(row);
  });
}

function openCart() {
  document.getElementById("cartOverlay").classList.add("open");
}

function closeCart() {
  document.getElementById("cartOverlay").classList.remove("open");
}

function bindEvents() {
  document.getElementById("qtyMinus").addEventListener("click", () => {
    if (state.quantity > 1) {
      state.quantity -= 1;
      renderProductDetail();
    }
  });

  document.getElementById("qtyPlus").addEventListener("click", () => {
    if (state.quantity < 10) {
      state.quantity += 1;
      renderProductDetail();
    }
  });

  document.getElementById("addToCartBtn").addEventListener("click", () => {
    addToCart(state.selectedFragranceId, state.selectedSize, state.quantity);
    openCart();
  });

  document.querySelectorAll(".thumb-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.galleryView = btn.dataset.view;
      renderProductDetail();
    });
  });

  document.querySelectorAll(".accordion-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".accordion-item");
      item.classList.toggle("open");
      const icon = trigger.querySelector(".acc-icon");
      if (icon) {
        icon.textContent = item.classList.contains("open") ? "−" : "+";
      }
    });
  });

  document.getElementById("openCartBtn").addEventListener("click", openCart);
  document.getElementById("closeCartBtn").addEventListener("click", closeCart);
  document.getElementById("cartOverlay").addEventListener("click", (e) => {
    if (e.target.id === "cartOverlay") closeCart();
  });

  document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (state.cart.length === 0) {
      showToast("กรุณาเลือกน้ำหอมลงตะกร้าก่อนครับ");
      return;
    }
    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const note = document.getElementById("orderNote").value.trim();
    showToast(`บันทึกคำสั่งซื้อ (${formatTHB(subtotal)}) เรียบร้อยแล้ว!`);
    state.cart = [];
    document.getElementById("orderNote").value = "";
    renderCart();
    closeCart();
    if (note) console.log("Order Note:", note);
  });

  // Mobile nav
  const mobileOverlay = document.getElementById("mobileNavOverlay");
  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    mobileOverlay.classList.add("open");
  });
  document.getElementById("closeMobileMenuBtn").addEventListener("click", () => {
    mobileOverlay.classList.remove("open");
  });
  mobileOverlay.addEventListener("click", (e) => {
    if (e.target.id === "mobileNavOverlay") mobileOverlay.classList.remove("open");
  });
  document.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", () => mobileOverlay.classList.remove("open"));
  });
}

renderProductDetail();
renderCollection();
renderCart();
bindEvents();

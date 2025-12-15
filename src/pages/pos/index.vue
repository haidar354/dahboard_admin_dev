<script setup lang="ts">
const mockReceipt = ref({
  merchantName: "[Merchant Name]",
  address: "[Merchant Address]",
  phone: "[Merchant Handphone]",
  date: "DD/MM/YYY",
  time: "HH:MM",
  orderId: "######",
  customer: "[Cust Name]",
  items: [
    {
      category: "[Product Category]",
      products: [
        { name: "[Product Name]", qty: 99, price: 999_999 },
        { name: "[Product Name]", qty: 99, price: 999_999 },
      ],
    },
    {
      category: "[Product Category]",
      products: [
        { name: "[Product Name]", qty: 99, price: 999_999 },
        { name: "[Product Name]", qty: 99, price: 999_999 },
      ],
    },
    {
      category: "[Product Category]",
      products: [
        { name: "[Product Name]", qty: 99, price: 999_999 },
        { name: "[Product Name]", qty: 99, price: 999_999 },
      ],
    },
  ],
  payments: {
    cash: 99_999_999,
    change: 99_999_999,
  },
  note: "Pembelian Anda gratis jika tidak diberi struk",
});

const formatNumber = (value: number) => value.toLocaleString("en-US");
const formatCurrency = (value: number) =>
  `Rp${value.toLocaleString("en-US")},00`;

const subtotal = computed(() =>
  mockReceipt.value.items.reduce((acc, category) => {
    const categoryTotal = category.products.reduce(
      (sum, product) => sum + product.qty * product.price,
      0
    );
    return acc + categoryTotal;
  }, 0)
);

const total = computed(() => subtotal.value);
</script>

<template>
  <div class="pos-page">
    <div class="receipt-container">
      <div class="receipt">
        <div class="text-center mb-5">
          <div class="merchant-name">{{ mockReceipt.merchantName }}</div>
          <div class="merchant-subtext">{{ mockReceipt.address }}</div>
          <div class="merchant-subtext">{{ mockReceipt.phone }}</div>
        </div>

        <div class="divider" />

        <div class="info-grid">
          <div class="info-row">
            <span>Tanggal</span>
            <span>{{ mockReceipt.date }} - {{ mockReceipt.time }}</span>
          </div>
          <div class="info-row">
            <span>Order ID</span>
            <span>{{ mockReceipt.orderId }}</span>
          </div>
          <div class="info-row">
            <span>Customer</span>
            <span>{{ mockReceipt.customer }}</span>
          </div>
        </div>

        <div class="divider" />

        <div
          v-for="(category, index) in mockReceipt.items"
          :key="index"
          class="mb-6"
        >
          <div class="category-title">{{ category.category }}</div>
          <div
            v-for="(product, pIdx) in category.products"
            :key="pIdx"
            class="product-block"
          >
            <div class="product-name">{{ product.name }}</div>
            <div class="item-row">
              <div class="item-left">
                <span class="qty">{{ product.qty }}x</span>
                <span class="at-price">@{{ formatNumber(product.price) }}</span>
              </div>
              <div class="item-total">
                {{ formatCurrency(product.qty * product.price) }}
              </div>
            </div>
          </div>
          <div v-if="index !== mockReceipt.items.length - 1" class="divider" />
        </div>

        <div class="divider" />

        <div class="summary">
          <div class="summary-row">
            <span>Subtotal</span>
            <span>{{ formatCurrency(subtotal) }}</span>
          </div>
          <div class="summary-row">
            <span>Total</span>
            <span>{{ formatCurrency(total) }}</span>
          </div>
          <div class="summary-row">
            <span>Total</span>
            <span>{{ formatCurrency(total) }}</span>
          </div>
        </div>

        <div class="divider" />

        <div class="summary">
          <div class="summary-row">
            <span>Tunai</span>
            <span>{{ formatCurrency(mockReceipt.payments.cash) }}</span>
          </div>
          <div class="summary-row">
            <span>Kembalian</span>
            <span>{{ formatCurrency(mockReceipt.payments.change) }}</span>
          </div>
        </div>

        <div class="divider" />

        <div class="text-center">
          <div class="thank-you">Terima Kasih</div>
          <div class="footer-note">{{ mockReceipt.note }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pos-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f5f5;
  padding: 32px 16px;
  box-sizing: border-box;
  color: #111;
  font-family: "Roboto Mono", "Courier New", monospace;
}

.receipt-container {
  width: 100%;
  max-width: 380px;
}

.receipt {
  background: #fff;
  border: 1px solid #e0e0e0;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  padding: 24px 20px 20px;
  border-radius: 12px;
  font-size: 14px;
  line-height: 1.6;
}

.merchant-name {
  font-size: 18px;
  margin-bottom: 8px;
}

.merchant-subtext {
  font-size: 13px;
  color: #555;
}

.divider {
  border-top: 1px dashed #222;
  margin: 16px 0;
}

.info-grid {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.info-row {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.category-title {
  font-weight: 600;
  margin-bottom: 6px;
}

.product-block + .product-block {
  margin-top: 12px;
}

.product-name {
  margin-bottom: 4px;
}

.item-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.item-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.qty {
  min-width: 32px;
}

.at-price {
  color: #444;
}

.item-total {
  min-width: 120px;
  text-align: right;
}

.summary {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
}

.thank-you {
  font-size: 18px;
  margin-bottom: 6px;
}

.footer-note {
  font-size: 11px;
}
</style>

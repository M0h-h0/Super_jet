export const paymentCSS = `
/* Additional UI elements for Trip Component */
.filters-row {
  display: flex;
  gap: 1rem;
  align-items: center;
}
.gov-select select {
  padding: 1rem;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  color: #1f2937;
  font-size: 1rem;
  outline: none;
  min-width: 250px;
  cursor: pointer;
}
.gov-select select:focus {
  border-color: #ff6b00;
  box-shadow: 0 0 0 3px rgba(255, 107, 0, 0.1);
}
.payment-section { margin-top: 1.5rem; }
.payment-options {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 1rem;
  margin-top: 0.5rem;
}
.payment-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.2s;
  background: #ffffff;
}
.payment-card:hover {
  border-color: #ff6b00;
  background: #fff7ed;
}
.payment-card.selected {
  border-color: #ff6b00;
  background: #fff7ed;
  box-shadow: 0 4px 6px rgba(255, 107, 0, 0.1);
}
.payment-card input[type="radio"] {
  display: none;
}
.payment-card .icon { font-size: 2rem; margin-bottom: 0.5rem; }

.success-modal { text-align: center; }
.success-icon {
  font-size: 4rem;
  color: #10b981;
  background: #d1fae5;
  width: 100px;
  height: 100px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  margin-bottom: 1.5rem;
}
.success-modal h2 { color: #1f2937; margin-bottom: 0.5rem; }
.success-modal p { color: #4b5563; }
.ticket-info { background: #f9fafb; padding: 1rem; border-radius: 12px; margin-top: 1rem; font-weight: 500; }
.center-btn { margin: 2rem auto 0 auto; justify-content: center; }
`;

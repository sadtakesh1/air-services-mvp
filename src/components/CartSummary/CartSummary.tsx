import { useCart } from "../../store/CartProvider";
import { formatMoney } from "../../utils/formatMoney";
import styles from "./CartSummary.module.scss";

export function CartSummary() {
  const { state, dispatch } = useCart();

  const items = Object.values(state.itemsById);
  const total = items.reduce(
    (sum, item) => sum + item.service.price * item.qty,
    0
  );

  return (
    <aside className={styles.summary}>
      <h2 className={styles.sectionTitle}>Итого</h2>

      {items.length === 0 ? (
        <div className={styles.summaryEmpty}>Пока ничего не выбрано</div>
      ) : (
        <ul className={styles.summaryList}>
          {items.map((item) => (
            <li key={item.service.id} className={styles.summaryRow}>
              <div className={styles.summaryName}>
                {item.service.title} × {item.qty}
              </div>

              <div className={styles.summaryPrice}>
                {formatMoney(item.service.price * item.qty)}
              </div>

              <button
                type="button"
                onClick={() =>
                  dispatch({ type: "REMOVE", serviceId: item.service.id })
                }
                className={styles.summaryRemoveButton}
              >
                Удалить
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className={styles.totalRow}>
        <span>Сумма</span>
        <b>{formatMoney(total)}</b>
      </div>

      <button
        className={styles.checkoutButton}
        type="button"
        disabled={items.length === 0}
      >
        Оформить заказ
      </button>
    </aside>
  );
}

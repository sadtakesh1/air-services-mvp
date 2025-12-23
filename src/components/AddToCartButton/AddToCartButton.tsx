import { useCart } from "../../store/CartProvider";
import type { Service } from "../../mock/services";
import styles from "./AddToCartButton.module.scss";

type Props = {
  service: Service;
};

export function AddToCartButton({ service }: Props) {
  const { state, dispatch } = useCart();

  const qty = state.itemsById[service.id]?.qty ?? 0;

  return (
    <button
      type="button"
      className={styles.cartButton}
      onClick={() => dispatch({ type: "ADD", service })}
    >
      {qty > 0 ? `Добавлено (${qty})` : "Добавить"}
    </button>
  );
}

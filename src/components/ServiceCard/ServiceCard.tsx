import type { Service } from "../../mock/services";
import { formatMoney } from "../../utils/formatMoney";
import { AddToCartButton } from "../AddToCartButton/AddToCartButton";
import styles from "./ServiceCard.module.scss";

type Props = {
  service: Service;
};

export function ServiceCard({ service }: Props) {
  return (
    <li className={styles.card}>
      <div className={styles.cardInfo}>
        <div className={styles.cardTitle}>{service.title}</div>
        <div className={styles.cardPrice}>{formatMoney(service.price)}</div>
      </div>

      <AddToCartButton service={service} />
    </li>
  );
}

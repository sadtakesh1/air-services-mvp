import styles from "./ServicesPage.module.scss";
import { services } from "../mock/services";
import { ServiceCard } from "../components/ServiceCard/ServiceCard";
import { CartSummary } from "../components/CartSummary/CartSummary";

export function ServicesPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Дополнительные услуги</h1>
        <p className={styles.subtitle}>Выберите нужные опции перед вылетом</p>
      </header>

      <section className={styles.layout}>
        <div className={styles.services}>
          <h2 className={styles.sectionTitle}>Список услуг</h2>

          <ul className={styles.list}>
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </ul>
        </div>

        <CartSummary />
      </section>
    </main>
  );
}

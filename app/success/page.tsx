import Link from "next/link";

export default function SuccessPage() {
  return (
    <main className="gradient-bg" style={{ minHeight: "100vh" }}>
      <div className="container" style={{ paddingTop: "6rem", paddingBottom: "6rem" }}>
        <div
          className="card"
          style={{
            maxWidth: "540px",
            margin: "0 auto",
            textAlign: "center",
            padding: "2.5rem",
          }}
        >
          <div className="badge" style={{ justifyContent: "center", marginBottom: "1.5rem" }}>
            ✅ Заявка отправлена
          </div>
          <h1 className="section-title" style={{ marginBottom: "1rem" }}>
            Спасибо, что выбрали МангалЛавку
          </h1>
          <p style={{ color: "rgba(47, 27, 18, 0.75)", fontSize: "1.05rem", lineHeight: 1.6, marginBottom: "2rem" }}>
            Мы уже получили вашу заявку. Менеджер свяжется с вами в течение 2 минут, чтобы уточнить детали заказа и
            подтвердить время доставки.
          </p>
          <Link className="button" href="/">
            Вернуться на главную
          </Link>
        </div>
      </div>
    </main>
  );
}

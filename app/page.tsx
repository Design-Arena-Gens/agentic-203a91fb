import Image from "next/image";

const menu = [
  {
    title: "Шашлык из свиной шейки",
    description:
      "Маринованный в гранатовом соке и специях, подается с маринованным луком и фирменным соусом наршараб.",
    price: "520 ₽",
    tags: ["330 г", "популярное"],
    image:
      "https://images.unsplash.com/photo-1608034509287-39596a5ede54?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Люля-кебаб из баранины",
    description:
      "Нежная баранина с кинзой и зирой, прожаренная до сочности. Подается с лавашом и соусом сметанно-чесночным.",
    price: "560 ₽",
    tags: ["280 г", "острота 5/10"],
    image:
      "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Шашлык из куриных бедрышек",
    description:
      "Сочное куриное мясо в сливочно-чесночном маринаде, идеальный выбор для тех, кто любит без косточек.",
    price: "430 ₽",
    tags: ["300 г", "легкий"],
    image:
      "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Овощи на мангале",
    description:
      "Болгарский перец, баклажаны, кабачки и томаты, прожаренные на углях с травами и оливковым маслом.",
    price: "310 ₽",
    tags: ["220 г", "вегетарианское"],
    image:
      "https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&w=800&q=80",
  },
];

const benefits = [
  {
    title: "45 минут до вашей двери",
    description:
      "Уточняем адрес и сразу отправляем курьера. Отследить заказ можно в личном кабинете или по телефону.",
  },
  {
    title: "Мясо с фермерских хозяйств",
    description:
      "Работаем с проверенными поставщиками: каждый кусочек проходит контроль качества и охлаждения.",
  },
  {
    title: "Маринады авторских рецептов",
    description:
      "Наши повара бережно сохраняют традиции и добавляют фирменные соусы, делая вкус запоминающимся.",
  },
  {
    title: "Гарантия горячего заказа",
    description:
      "Если шашлык приедет холодным — мы бесплатно заменим заказ и доставим повторно в удобное время.",
  },
];

const process = [
  {
    title: "Оформление заказа",
    description:
      "Выбирайте блюда на сайте и оставляйте номер телефона. Курьер уточнит детали, если это необходимо.",
  },
  {
    title: "Маринад и жарка",
    description:
      "Наше производство работает без выходных. Шашлык жарится на углях прямо перед отправкой.",
  },
  {
    title: "Бережная доставка",
    description:
      "Используем термосумки и герметичные контейнеры, чтобы сохранить температуру и аромат блюд.",
  },
];

const testimonials = [
  {
    name: "Анна",
    role: "HR-менеджер",
    text: "Заказываем для офиса уже полгода. Всегда вовремя, мясо нежное, гарниры не пересушены. Курьеры приветливые.",
  },
  {
    name: "Игорь",
    role: "Ресторатор",
    text: "Как человек из индустрии, ценю внимание к деталям: маринад, упаковка, сервировка — тут все на уровне.",
  },
  {
    name: "Мария",
    role: "Мама двоих детей",
    text: "Любим их куриный шашлык — дети едят с удовольствием. Радует, что можно заказать на определенное время.",
  },
];

const featuredBadges = [
  { label: "3500+", sub: "довольных клиентов ежемесячно" },
  { label: "4.9 / 5", sub: "рейтинг по отзывам" },
  { label: "199 ₽", sub: "доставка по городу" },
];

export default function Home() {
  return (
    <main className="gradient-bg">
      <div className="container">
        <header className="nav">
          <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
            <span className="badge">
              <span role="img" aria-label="fire">
                🔥
              </span>
              МангалЛавка
            </span>
            <strong style={{ fontSize: "1rem" }}>Доставка шашлыка и кавказской кухни</strong>
          </div>
          <nav className="nav-links">
            <a href="#menu">Меню</a>
            <a href="#benefits">Почему мы</a>
            <a href="#process">Как это работает</a>
            <a href="#reviews">Отзывы</a>
            <a href="#order" style={{ fontWeight: 700 }}>
              Заказать
            </a>
          </nav>
        </header>

        <section className="hero">
          <div>
            <h1 className="hero-title">
              Сочные шашлыки
              <br /> с доставкой за 45 минут
            </h1>
            <p className="hero-description">
              «МангалЛавка» — это команда мангальщиков, которые жарят мясо на открытом огне, как для себя. Мы
              привезем горячее и ароматное блюдо точно к вашему столу — домой, в офис или на пикник.
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <a className="button" href="#order">
                Оформить заказ
              </a>
              <a
                href="tel:+78005553535"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  fontWeight: 600,
                  color: "#d44c30",
                }}
              >
                <span role="img" aria-label="phone">
                  ☎️
                </span>
                +7 (800) 555-35-35
              </a>
            </div>
            <div className="hero-stats">
              {featuredBadges.map((item) => (
                <div key={item.label} className="stat">
                  <span className="stat-number">{item.label}</span>
                  <span style={{ color: "rgba(47, 27, 18, 0.65)", fontSize: "0.95rem" }}>{item.sub}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div
              style={{
                position: "relative",
                borderRadius: "28px",
                overflow: "hidden",
                boxShadow: "0 25px 50px rgba(120, 52, 19, 0.18)",
              }}
            >
              <Image
                src="https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=1200&q=80"
                alt="Шашлык на мангале"
                width={720}
                height={480}
                priority
              />
            </div>
          </div>
        </section>

        <section id="menu" style={{ padding: "3.5rem 0" }}>
          <div className="card" style={{ marginBottom: "2.5rem" }}>
            <div className="badge">
              <span role="img" aria-label="sparkles">
                ✨
              </span>
              Хиты недели
            </div>
            <h2 className="section-title">Меню мангала</h2>
            <p className="section-subtitle">
              Каждый день подготавливаем свежие маринады и жарим мясо на углях перед отправкой. Выбирайте любимые
              позиции, добавляйте гарниры и соусы — соберите идеальный шашлык в пару кликов.
            </p>
            <div className="menu-grid">
              {menu.map((item) => (
                <article key={item.title} className="menu-card">
                  <div style={{ borderRadius: "18px", overflow: "hidden" }}>
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={400}
                      height={280}
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <div>
                    <h3 style={{ fontSize: "1.3rem", margin: "0 0 0.5rem 0" }}>{item.title}</h3>
                    <p style={{ color: "rgba(47, 27, 18, 0.7)", fontSize: "0.98rem", lineHeight: 1.5 }}>
                      {item.description}
                    </p>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span className="menu-price">{item.price}</span>
                    <a className="button" style={{ padding: "0.6rem 1.4rem" }} href="#order">
                      Заказать
                    </a>
                  </div>
                  <div className="menu-tags">
                    {item.tags.map((tag) => (
                      <span key={tag} className="menu-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="benefits" style={{ padding: "3rem 0" }}>
          <h2 className="section-title">Почему нас выбирают</h2>
          <p className="section-subtitle">
            Мы делаем доставку шашлыка простой и предсказуемой: заботимся о продукте на каждом этапе — от закупки
            мяса до доставки к вашему столу.
          </p>
          <div className="benefits">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="card">
                <h3 style={{ margin: "0 0 0.75rem 0" }}>{benefit.title}</h3>
                <p style={{ color: "rgba(47, 27, 18, 0.7)" }}>{benefit.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="process" style={{ padding: "3rem 0" }}>
          <div className="card">
            <div className="badge">
              <span role="img" aria-label="skewer">
                🍢
              </span>
              Просто как 1-2-3
            </div>
            <h2 className="section-title">Как мы готовим и доставляем</h2>
            <p className="section-subtitle">
              В среднем путь шашлыка от мангала до вашей двери занимает 45 минут. Вы точно знаете, на каком этапе
              находится заказ и когда он будет доставлен.
            </p>
            <div className="process">
              {process.map((step) => (
                <div key={step.title} className="card process-card">
                  <h3 style={{ margin: "0 0 0.75rem 0" }}>{step.title}</h3>
                  <p style={{ color: "rgba(47, 27, 18, 0.7)" }}>{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="reviews" style={{ padding: "3rem 0" }}>
          <h2 className="section-title">Что говорят клиенты</h2>
          <p className="section-subtitle">
            У нас более 1500 отзывов на независимых площадках. Мы внимательно следим за качеством сервиса и сразу
            реагируем на каждое обращение.
          </p>
          <div className="testimonials">
            {testimonials.map((item) => (
              <article key={item.name} className="testimonial-card">
                <p style={{ fontSize: "1.05rem", lineHeight: 1.6, color: "rgba(47, 27, 18, 0.85)" }}>
                  “{item.text}”
                </p>
                <div className="testimonial-author">
                  <div className="avatar">{item.name.slice(0, 1)}</div>
                  <div>
                    <strong>{item.name}</strong>
                    <div style={{ fontSize: "0.9rem", color: "rgba(47, 27, 18, 0.7)" }}>{item.role}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="order" style={{ padding: "3.5rem 0" }}>
          <div className="cta">
            <div className="cta-text">
              <h2 style={{ fontSize: "2.2rem", marginBottom: "1rem" }}>Готовы заказать шашлык?</h2>
              <p style={{ fontSize: "1.05rem", lineHeight: 1.6, marginBottom: "1.5rem" }}>
                Оставьте контакты — перезвоним за 2 минуты, уточним детали и отправим курьера. Можно указать время,
                пожелания к прожарке и дополнительные блюда.
              </p>
              <form
                action="https://formsubmit.co/shashlik@mangallavka.ru"
                method="POST"
                style={{ display: "grid", gap: "0.75rem", maxWidth: "360px" }}
              >
                <input type="hidden" name="_subject" value="Новый заказ с сайта МангалЛавка" />
                <input
                  type="hidden"
                  name="_next"
                  value="https://agentic-203a91fb.vercel.app/success"
                />
                <input
                  required
                  name="name"
                  placeholder="Ваше имя"
                  style={{
                    borderRadius: "12px",
                    border: "none",
                    padding: "0.9rem 1rem",
                    fontSize: "1rem",
                    fontFamily: "inherit",
                  }}
                />
                <input
                  required
                  name="phone"
                  placeholder="+7 (___) ___-__-__"
                  style={{
                    borderRadius: "12px",
                    border: "none",
                    padding: "0.9rem 1rem",
                    fontSize: "1rem",
                    fontFamily: "inherit",
                  }}
                />
                <textarea
                  name="comment"
                  placeholder="Что привезти? Укажите блюда, количество порций и время доставки."
                  rows={4}
                  style={{
                    borderRadius: "12px",
                    border: "none",
                    padding: "0.9rem 1rem",
                    fontSize: "1rem",
                    fontFamily: "inherit",
                    resize: "vertical",
                  }}
                />
                <button className="button" type="submit">
                  Отправить заявку
                </button>
              </form>
            </div>
            <div className="cta-illustration">
              <div className="cta-phone">
                <div
                  style={{
                    background: "#fff",
                    borderRadius: "18px",
                    padding: "1rem",
                    display: "grid",
                    gap: "0.75rem",
                  }}
                >
                  <span className="badge" style={{ alignSelf: "start" }}>
                    🚚 Курьер в пути
                  </span>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <div
                      style={{
                        width: "42px",
                        height: "42px",
                        borderRadius: "14px",
                        background: "linear-gradient(135deg, #ff8a50, #ff7043)",
                      }}
                    />
                    <div style={{ display: "grid", gap: "0.25rem" }}>
                      <strong style={{ fontSize: "0.95rem" }}>Александр (через 8 минут)</strong>
                      <span style={{ fontSize: "0.85rem", color: "rgba(47, 27, 18, 0.7)" }}>
                        Доставляет: Шашлык из шейки × 2, соус ткемали
                      </span>
                    </div>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontWeight: 700, fontSize: "1.05rem" }}>Сумма 1500 ₽</span>
                    <span style={{ fontSize: "0.85rem", color: "rgba(47, 27, 18, 0.65)" }}>
                      Оплата: онлайн
                    </span>
                  </div>
                  <a className="button" style={{ justifyContent: "center" }} href="tel:+78005553535">
                    Позвонить курьеру
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer className="footer">
          <div className="footer-links">
            <a href="#">Политика конфиденциальности</a>
            <a href="#">Договор оферты</a>
            <a href="mailto:hello@mangallavka.ru">hello@mangallavka.ru</a>
            <a href="tel:+78005553535">+7 (800) 555-35-35</a>
          </div>
          <small>© {new Date().getFullYear()} МангалЛавка — доставка шашлыка. Все права защищены.</small>
        </footer>
      </div>
    </main>
  );
}

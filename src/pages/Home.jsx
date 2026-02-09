function Home() {
  return (
    <main>
      {/* HERO */}
      <section
        className="d-flex align-items-center justify-content-center text-center"
        style={{
          minHeight: "100vh",
          backgroundImage: "url('/images/hero.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="text-white">
          <h1>John Doe</h1>
          <h2 className="mb-4">Développeur Web</h2>
          <button className="btn btn-primary">
            En savoir plus
          </button>
        </div>
      </section>
    </main>
  );
}

export default Home;

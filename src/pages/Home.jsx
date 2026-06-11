import Hero from "../components/Hero";

function Home() {
  return (
    <>
      <Hero />

      <section className="section">
        <h2>Why Choose Us?</h2>

        <div className="grid">
          <div className="card">Modern Equipment</div>
          <div className="card">Expert Trainers</div>
          <div className="card">24/7 Support</div>
        </div>
      </section>
    </>
  );
}

export default Home;
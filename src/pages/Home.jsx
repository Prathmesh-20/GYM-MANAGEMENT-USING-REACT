import Hero from "../components/Hero";

function Home() {
  return (
    <>
      <Hero />

      {/* Why Choose Us */}
      <section className="section">
        <h2 className="section-title">Why Choose FITNEX PRO?</h2>

        <div className="grid">
          <div className="card">
            <h3>🏋 Modern Equipment</h3>
            <p>Latest imported fitness machines.</p>
          </div>

          <div className="card">
            <h3>💪 Expert Trainers</h3>
            <p>Certified personal trainers.</p>
          </div>

          <div className="card">
            <h3>🥗 Nutrition Plans</h3>
            <p>Custom diet plans for every member.</p>
          </div>

          <div className="card">
            <h3>⏰ Flexible Timing</h3>
            <p>Open from 5 AM to 11 PM.</p>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="section dark-section">
        <h2 className="section-title">Featured Programs</h2>

        <div className="program-grid">
          <div className="program-card">
            <img
              src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61"
              alt="Weight Training"
            />
            <h3>Weight Training</h3>
          </div>

          <div className="program-card">
            <img
              src="https://images.unsplash.com/photo-1518611012118-696072aa579a"
              alt="Cardio"
            />
            <h3>Cardio Fitness</h3>
          </div>

          <div className="program-card">
            <img
              src="https://images.unsplash.com/photo-1506126613408-eca07ce68773"
              alt="Yoga"
            />
            <h3>Yoga Classes</h3>
          </div>

          <div className="program-card">
            <img
              src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b"
              alt="CrossFit"
            />
            <h3>CrossFit</h3>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats">
        <div>
          <h1>5000+</h1>
          <p>Happy Members</p>
        </div>

        <div>
          <h1>50+</h1>
          <p>Professional Trainers</p>
        </div>

        <div>
          <h1>15+</h1>
          <p>Years Experience</p>
        </div>

        <div>
          <h1>20+</h1>
          <p>Fitness Awards</p>
        </div>
      </section>

      {/* Gallery */}
      <section className="section">
        <h2 className="section-title">Gym Gallery</h2>

        <div className="gallery">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48"
            alt=""
          />
          <img
            src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f"
            alt=""
          />
          <img
            src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd"
            alt=""
          />
          <img
            src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f"
            alt=""
          />
        </div>
      </section>

      {/* Testimonials */}
      <section className="section dark-section">
        <h2 className="section-title">Member Testimonials</h2>

        <div className="grid">
          <div className="card">
            <p>
              "Lost 12kg in just 4 months. Amazing trainers and atmosphere!"
            </p>
            <h4>- Rahul Patel</h4>
          </div>

          <div className="card">
            <p>
              "Best gym in the city. Premium equipment and great support."
            </p>
            <h4>- Priya Sharma</h4>
          </div>

          <div className="card">
            <p>
              "The diet and workout plans completely changed my lifestyle."
            </p>
            <h4>- Amit Verma</h4>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
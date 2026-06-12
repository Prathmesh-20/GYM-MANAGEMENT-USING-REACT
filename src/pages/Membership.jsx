function Membership() {
  return (
    <div className="membership-page">

      {/* Hero Section */}
      <section className="membership-hero">
        <div className="membership-overlay">
          <h1>Choose Your Membership Plan</h1>

          <p>
            Flexible plans designed for every fitness goal and budget.
          </p>
        </div>
      </section>

      {/* Membership Cards */}
      <section className="section">
        <h2 className="section-title">
          Membership Packages
        </h2>

        <div className="membership-grid">

          <div className="membership-card">
            <h3>Basic Plan</h3>
            <h1>₹999</h1>
            <span>/month</span>

            <ul>
              <li>✔ Gym Access</li>
              <li>✔ Locker Facility</li>
              <li>✔ Free Assessment</li>
              <li>❌ Personal Trainer</li>
              <li>❌ Nutrition Plan</li>
            </ul>

            <button>Join Now</button>
          </div>

          <div className="membership-card popular">
            <div className="badge">MOST POPULAR</div>

            <h3>Premium Plan</h3>
            <h1>₹1,999</h1>
            <span>/month</span>

            <ul>
              <li>✔ Full Gym Access</li>
              <li>✔ Group Classes</li>
              <li>✔ Locker Facility</li>
              <li>✔ Diet Guidance</li>
              <li>✔ Fitness Tracking</li>
            </ul>

            <button>Join Now</button>
          </div>

          <div className="membership-card">
            <h3>Elite Plan</h3>
            <h1>₹2,999</h1>
            <span>/month</span>

            <ul>
              <li>✔ Everything in Premium</li>
              <li>✔ Personal Trainer</li>
              <li>✔ Customized Diet Plan</li>
              <li>✔ Priority Support</li>
              <li>✔ Recovery Sessions</li>
            </ul>

            <button>Join Now</button>
          </div>

          <div className="membership-card">
            <h3>Annual Elite</h3>
            <h1>₹29,999</h1>
            <span>/year</span>

            <ul>
              <li>✔ Unlimited Access</li>
              <li>✔ Personal Trainer</li>
              <li>✔ Nutrition Coaching</li>
              <li>✔ VIP Support</li>
              <li>✔ 2 Months Free</li>
            </ul>

            <button>Join Now</button>
          </div>

        </div>
      </section>

      {/* Benefits */}
      <section className="membership-benefits">
        <h2>Benefits of Membership</h2>

        <div className="benefits-grid">
          <div className="benefit-card">
            <h3>🏋 Modern Equipment</h3>
            <p>Access to premium strength and cardio machines.</p>
          </div>

          <div className="benefit-card">
            <h3>🥗 Nutrition Support</h3>
            <p>Professional guidance for healthy eating habits.</p>
          </div>

          <div className="benefit-card">
            <h3>👨‍🏫 Expert Trainers</h3>
            <p>Certified trainers ready to assist your journey.</p>
          </div>

          <div className="benefit-card">
            <h3>🔥 Group Classes</h3>
            <p>Stay motivated with energetic fitness sessions.</p>
          </div>
        </div>
      </section>

      {/* Which Plan is Best */}
      <section className="section">
        <h2 className="section-title">
          Which Plan Should You Choose?
        </h2>

        <div className="plan-guide">

          <div className="guide-card">
            <h3>Basic</h3>
            <p>
              Best for beginners who want affordable gym access.
            </p>
          </div>

          <div className="guide-card">
            <h3>Premium</h3>
            <p>
              Ideal for most members because it balances price and features.
            </p>
          </div>

          <div className="guide-card">
            <h3>Elite</h3>
            <p>
              Perfect for serious fitness enthusiasts looking for faster results.
            </p>
          </div>

        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <h2 className="section-title">
          Frequently Asked Questions
        </h2>

        <div className="faq-card">
          <h3>Can I upgrade my plan later?</h3>
          <p>Yes, you can upgrade anytime.</p>
        </div>

        <div className="faq-card">
          <h3>Do memberships include trainers?</h3>
          <p>
            Personal trainers are included in Elite and Annual Elite plans.
          </p>
        </div>

        <div className="faq-card">
          <h3>Do you provide diet plans?</h3>
          <p>
            Premium and Elite members receive nutrition guidance.
          </p>
        </div>
      </section>

    </div>
  );
}

export default Membership;
function Trainers() {
  const trainers = [
    {
      name: "Michael Anderson",
      image:
        "https://images.unsplash.com/photo-1567013127542-490d757e51fc",
      role: "Head Strength Coach",
      experience: "12 Years",
      awards: "National Fitness Excellence Award 2023",
      expertise: [
        "Strength Training",
        "Muscle Building",
        "Powerlifting",
        "Sports Conditioning",
      ],
      certifications:
        "Certified Strength & Conditioning Specialist (CSCS)",
      quote:
        "Consistency beats motivation. Small efforts every day create extraordinary results.",
    },

    {
      name: "Sophia Wilson",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80",
      role: "Senior Fitness Trainer",
      experience: "9 Years",
      awards: "Best Female Fitness Coach 2022",
      expertise: [
        "Weight Loss",
        "Functional Training",
        "HIIT Workouts",
        "Women's Fitness",
      ],
      certifications:
        "ACE Certified Personal Trainer",
      quote:
        "Fitness is not about being better than someone else. It's about being better than you used to be.",
    },

    {
      name: "Daniel Roberts",
      image:
        "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b",
      role: "CrossFit Specialist",
      experience: "8 Years",
      awards: "CrossFit Champion Coach",
      expertise: [
        "CrossFit",
        "Athletic Performance",
        "Endurance Training",
        "Conditioning",
      ],
      certifications:
        "CrossFit Level 2 Trainer",
      quote:
        "Push your limits today so tomorrow becomes easier.",
    },

    {
      name: "Emma Johnson",
      image:
        "https://images.unsplash.com/photo-1548690312-e3b507d8c110",
      role: "Yoga & Wellness Coach",
      experience: "10 Years",
      awards: "Wellness Excellence Award",
      expertise: [
        "Yoga",
        "Mobility Training",
        "Recovery Sessions",
        "Mindfulness",
      ],
      certifications:
        "International Yoga Alliance Certified",
      quote:
        "A healthy body begins with a calm and focused mind.",
    },
  ];

  return (
    <div className="trainers-page">

      {/* Hero Banner */}
      <section className="trainer-hero">
        <div className="trainer-overlay">
          <h1>Meet Our Expert Trainers</h1>

          <p>
            Learn from certified professionals who are passionate about helping
            you achieve your fitness goals.
          </p>
        </div>
      </section>

      {/* Trainer Cards */}
      <section className="section">
        <h2 className="section-title">
          Professional Coaching Team
        </h2>

        <div className="trainer-grid">

          {trainers.map((trainer, index) => (
            <div className="trainer-card" key={index}>

              <img
                src={trainer.image}
                alt={trainer.name}
              />

              <div className="trainer-info">
                <h2>{trainer.name}</h2>

                <h4>{trainer.role}</h4>

                <p>
                  <strong>Experience:</strong>{" "}
                  {trainer.experience}
                </p>

                <p>
                  <strong>Award:</strong>{" "}
                  {trainer.awards}
                </p>

                <p>
                  <strong>Certification:</strong>{" "}
                  {trainer.certifications}
                </p>

                <h4>Expertise</h4>

                <ul>
                  {trainer.expertise.map((skill, i) => (
                    <li key={i}>{skill}</li>
                  ))}
                </ul>

                <div className="trainer-quote">
                  "{trainer.quote}"
                </div>

                <button>
                  Book Personal Session
                </button>

              </div>
            </div>
          ))}

        </div>
      </section>

      {/* Why Train With Us */}
      <section className="trainer-benefits">
        <h2>Why Train With FITNEX PRO Coaches?</h2>

        <div className="benefits-grid">

          <div className="benefit-card">
            <h3>🏆 Certified Experts</h3>
            <p>
              Internationally recognized certifications and professional
              experience.
            </p>
          </div>

          <div className="benefit-card">
            <h3>📈 Goal-Oriented Plans</h3>
            <p>
              Customized workout plans designed around your fitness goals.
            </p>
          </div>

          <div className="benefit-card">
            <h3>🥗 Nutrition Guidance</h3>
            <p>
              Meal planning and healthy eating recommendations.
            </p>
          </div>

          <div className="benefit-card">
            <h3>💪 Motivation & Support</h3>
            <p>
              Continuous guidance to keep you accountable and progressing.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}

export default Trainers;
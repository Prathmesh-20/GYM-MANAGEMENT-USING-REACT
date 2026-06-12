function Schedule() {
  return (
    <div className="schedule-page">

      {/* Hero Section */}
      <section className="schedule-hero">
        <div className="schedule-overlay">
          <h1>Weekly Fitness Schedule</h1>

          <p>
            Structured workout plans designed to maximize strength,
            endurance, and overall fitness.
          </p>
        </div>
      </section>

      {/* Weekly Schedule */}
      <section className="section">
        <h2 className="section-title">
          Weekly Training Program
        </h2>

        <div className="schedule-table">

          <table>
            <thead>
              <tr>
                <th>Day</th>
                <th>Workout</th>
                <th>Duration</th>
                <th>Calories</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Monday</td>
                <td>Chest & Triceps</td>
                <td>90 Min</td>
                <td>600+</td>
              </tr>

              <tr>
                <td>Tuesday</td>
                <td>Back & Biceps</td>
                <td>90 Min</td>
                <td>650+</td>
              </tr>

              <tr>
                <td>Wednesday</td>
                <td>Cardio & Core</td>
                <td>75 Min</td>
                <td>700+</td>
              </tr>

              <tr>
                <td>Thursday</td>
                <td>Shoulders</td>
                <td>90 Min</td>
                <td>550+</td>
              </tr>

              <tr>
                <td>Friday</td>
                <td>Leg Day</td>
                <td>100 Min</td>
                <td>800+</td>
              </tr>

              <tr>
                <td>Saturday</td>
                <td>CrossFit & Functional</td>
                <td>90 Min</td>
                <td>750+</td>
              </tr>

              <tr>
                <td>Sunday</td>
                <td>Yoga & Recovery</td>
                <td>60 Min</td>
                <td>300+</td>
              </tr>
            </tbody>
          </table>

        </div>
      </section>

      {/* Daily Workouts */}
      <section className="section">
        <h2 className="section-title">
          Detailed Workout Plans
        </h2>

        <div className="workout-grid">
          <article className="workout-card">
            <img
              src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61"
              alt="Chest Workout"
            />

            <h3>Monday - Chest & Triceps</h3>

            <ul>
              <li>Bench Press - 4 Sets</li>
              <li>Incline Dumbbell Press - 4 Sets</li>
              <li>Cable Fly - 3 Sets</li>
              <li>Dips - 3 Sets</li>
              <li>Tricep Pushdown - 4 Sets</li>
            </ul>
          </article>

          <article className="workout-card">
            <img
              src="https://images.unsplash.com/photo-1518611012118-696072aa579a"
              alt="Back Workout"
            />

            <h3>Tuesday - Back & Biceps</h3>

            <ul>
              <li>Deadlift - 4 Sets</li>
              <li>Lat Pulldown - 4 Sets</li>
              <li>Seated Row - 4 Sets</li>
              <li>Barbell Curl - 3 Sets</li>
              <li>Hammer Curl - 3 Sets</li>
            </ul>
          </article>

          <article className="workout-card">
            <img
              src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b"
              alt="Cardio Workout"
            />

            <h3>Wednesday - Cardio & Core</h3>

            <ul>
              <li>Treadmill Running - 20 Min</li>
              <li>Burpees - 4 Sets</li>
              <li>Mountain Climbers - 3 Sets</li>
              <li>Plank - 3 Sets</li>
              <li>Russian Twists - 3 Sets</li>
            </ul>
          </article>

          <article className="workout-card">
            <img
              src="https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1200&q=80"
              alt="Shoulder Workout"
            />

            <h3>Thursday - Shoulders & Traps</h3>

            <ul>
              <li>Overhead Press - 4 Sets</li>
              <li>Dumbbell Shoulder Press - 4 Sets</li>
              <li>Lateral Raises - 3 Sets</li>
              <li>Front Raises - 3 Sets</li>
              <li>Shrugs - 4 Sets</li>
            </ul>

            <p><strong>Target:</strong> Shoulders & Trapezius</p>
            <p><strong>Duration:</strong> 90 Minutes</p>
            <p><strong>Level:</strong> Intermediate</p>
          </article>

          <article className="workout-card">
            <img
              src="https://images.unsplash.com/photo-1434596922112-19c563067271?auto=format&fit=crop&w=1200&q=80"
              alt="Leg Workout"
            />

            <h3>Friday - Leg Day</h3>

            <ul>
              <li>Barbell Squats - 4 Sets</li>
              <li>Leg Press - 4 Sets</li>
              <li>Walking Lunges - 3 Sets</li>
              <li>Leg Extensions - 3 Sets</li>
              <li>Standing Calf Raises - 4 Sets</li>
            </ul>

            <p><strong>Target:</strong> Quads, Hamstrings & Calves</p>
            <p><strong>Duration:</strong> 100 Minutes</p>
            <p><strong>Level:</strong> Intermediate to Advanced</p>
          </article>

          <article className="workout-card">
            <img
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80"
              alt="CrossFit Workout"
            />

            <h3>Saturday - CrossFit & Functional Training</h3>

            <ul>
              <li>Battle Ropes - 4 Rounds</li>
              <li>Box Jumps - 3 Sets</li>
              <li>Kettlebell Swings - 4 Sets</li>
              <li>Burpees - 3 Sets</li>
              <li>Sled Push - 4 Rounds</li>
            </ul>

            <p><strong>Target:</strong> Full Body Conditioning</p>
            <p><strong>Duration:</strong> 90 Minutes</p>
            <p><strong>Level:</strong> Advanced</p>
          </article>

          <article className="workout-card">
            <img
              src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80"
              alt="Yoga Session"
            />

            <h3>Sunday - Yoga & Recovery</h3>

            <ul>
              <li>Breathing Exercises - 10 Min</li>
              <li>Sun Salutation - 5 Rounds</li>
              <li>Stretching Routine - 20 Min</li>
              <li>Balance Poses - 15 Min</li>
              <li>Meditation - 15 Min</li>
            </ul>

            <p><strong>Target:</strong> Flexibility & Recovery</p>
            <p><strong>Duration:</strong> 60 Minutes</p>
            <p><strong>Level:</strong> Beginner Friendly</p>
          </article>
        </div>
      </section>

      {/* Group Classes */}
      <section className="group-classes">
        <h2>Group Classes Schedule</h2>

        <div className="class-grid">

          <div className="class-card">
            <h3>🧘 Yoga</h3>
            <p>Monday - Friday</p>
            <p>6:00 AM - 7:00 AM</p>
          </div>

          <div className="class-card">
            <h3>🔥 HIIT</h3>
            <p>Tuesday & Thursday</p>
            <p>7:00 PM - 8:00 PM</p>
          </div>

          <div className="class-card">
            <h3>💪 CrossFit</h3>
            <p>Saturday</p>
            <p>8:00 AM - 10:00 AM</p>
          </div>

          <div className="class-card">
            <h3>🚴 Spinning</h3>
            <p>Wednesday</p>
            <p>6:30 PM - 7:30 PM</p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <h1>Start Your Fitness Journey Today</h1>

        <p>
          Follow our structured training schedules and achieve
          your dream physique faster.
        </p>

        <button>Join FITNEX PRO</button>
      </section>

    </div>
  );
}

export default Schedule;
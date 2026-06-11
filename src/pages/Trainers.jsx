import TrainerCard from "../components/TrainerCard";

function Trainers() {
  return (
    <div className="page">
      <h1>Our Trainers</h1>

      <div className="grid">
        <TrainerCard
          name="John Smith"
          specialty="Strength Coach"
        />

        <TrainerCard
          name="Sarah Johnson"
          specialty="Yoga Expert"
        />

        <TrainerCard
          name="Mike Wilson"
          specialty="Cardio Trainer"
        />
      </div>
    </div>
  );
}

export default Trainers;
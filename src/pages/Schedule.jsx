function Schedule() {
  return (
    <div className="page">
      <h1>Gym Schedule</h1>

      <table>
        <thead>
          <tr>
            <th>Day</th>
            <th>Activity</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Monday</td>
            <td>Chest Workout</td>
          </tr>

          <tr>
            <td>Tuesday</td>
            <td>Back Workout</td>
          </tr>

          <tr>
            <td>Wednesday</td>
            <td>Cardio</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Schedule;
import Card from "../components/Card";

function Dashboard() {
  return (
    <div>

      <div className="grid grid-cols-3 gap-5">

        <Card
          title="Attendance"
          value="92%"
        />

        <Card
          title="Assignments"
          value="8"
        />

        <Card
          title="CGPA"
          value="8.7"
        />

      </div>

    </div>
  );
}

export default Dashboard;
import Student from "./Student";

function App() {
  return (
    <div>
      <h1>My Classroom</h1>
      <Student
        name="dipak"
        age={20}
        course="React Development"
      />
      <Student
        name="dipak"
        age={22}
        course="Web Design"
      />
      <Student
        name="dipak"
        age={21}
        course="Data Science"
      />
    </div>
  );
}

export default App;
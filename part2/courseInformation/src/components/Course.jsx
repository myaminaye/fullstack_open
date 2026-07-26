const Course = (props) => {
  const parts = props.course.parts;
  const name = props.course.name;
  const total = props.course.parts.reduce((sum, part) => {
    return sum + part.exercises
  }, 0)

  return (
    <>
      <h3>{name}</h3>
      {parts.map((part) => (
        <p key={part.name}>
          {part.name} - {part.exercises}
        </p>
      ))}
      <b>total of {total} exercises</b>
    </>
  );
};

export default Course
import PropTypes from 'prop-types';

function Student(props) {
  return (
    <div className="student">
      <p>Name: {props.name}</p>
      <p>Age: {props.age}</p>
      <p>Student: {props.isStudent ? "Yes" : "No"}</p>
    </div>
  );
}

// Define prop types
Student.propTypes = {
  name: PropTypes.string.isRequired,  // must be string
  age: PropTypes.number,              // number is optional
  isStudent: PropTypes.bool           // boolean is optional
};

export default Student;

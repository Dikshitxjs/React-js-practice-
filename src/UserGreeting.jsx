function UserGreeting(props) {
  return (
    <div>
      {props.isLoggedIn ? (
        <h2>Welcome {props.username}</h2>
      ) : (
        <h2>Please log in to continue</h2>
      )}
    </div>
  );
}

export default UserGreeting;

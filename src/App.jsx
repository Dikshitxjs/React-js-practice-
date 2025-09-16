import UserGreeting from "./UserGreeting";
import List from "./assets/List";

function App() {
  return (
    <>
<UserGreeting isLoggedIn={false} username="DikshitPhuyal"/>
<List/>
</>
  );
}

export default App;

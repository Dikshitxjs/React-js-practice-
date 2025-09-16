function List() {
  const fruits = [
    { id: 1, name: "apple", calories: 95 },
    { id: 2, name: "banana", calories: 50 },
    { id: 3, name: "mango", calories: 37 },
    { id: 4, name: "cucumber", calories: 10 }
  ];

//   // Alphabetical sort by name
//   fruits.sort((a, b) => a.name.localeCompare(b.name));

// //Numeric sort by numbers
//   fruits.sort((a,b)=> a.calories - b.calories);
 const lowCalFruits = fruits.filter( fruit=> fruit.calories<100);
 
  // Map fruits to list items
  const listItems = fruits.map(fruit => (
    <li key={fruit.id}>
      {fruit.name} : {fruit.calories} cal
    </li>
  ));

  return <ol>{listItems}</ol>;
}

export default List;

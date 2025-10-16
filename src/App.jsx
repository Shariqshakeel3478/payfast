import { useState, useEffect } from 'react'
import Form from './Form'
import Test from './Test'



function App() {
  const [showForm, setShowForm] = useState(true);

  useEffect(() => {

    const timer = setTimeout(() => {
      setShowForm(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return showForm ? <Form /> : <Test />
}








export default App

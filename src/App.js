import logo from './logo.svg';
import './App.css';
import Login from './Components/Membership/login';
import Register from './Components/Membership/Register';
import Details from './Components/Catelog/Details';
import List from './Components/Catelog/List';
function App() {
  return (
    <div className="App">
        <h1>Hello, World!</h1>
        <hr></hr>
        <table>
          <tr> 
            <td><Login /> </td>
            <td><Register /></td>
            <td><Details  title="Rose" price={100} likes={5000} imageSrc="/Images/gerbera.jpeg" /></td> 
            <td><List /></td>
          </tr>
        </table>
    </div>
  );
}

export default App;

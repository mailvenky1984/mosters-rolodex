import logo from "./logo.svg";
import "./App.css";
import { Component } from "react";
import { CardList } from "./components/card-list/card-list.component";
import { SearchBox } from "./components/search-box/search-box.component";
class App extends Component {
  constructor() {
    super();
    this.state = {
      //string: 'Hello This is Venky'
      /*     monsters:[
              {
                name: 'Venky',
                id : 'abc'
              }
              ,{
                name: 'Ramya',
                id : 'def'
              },
              {
                name: 'Hansuja',
                id : 'ghi'
              },
              {
                name: 'Saatvik',
                id : 'jkl'
              }        
       ]  */
      monsters: [],
      searchField: "",
    };

    // this.handleChange = this.handleChange.bind(this);
  }

  componentDidMount() {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((users) => this.setState({ monsters: users }));
  }

  handleChange = (e) => {
    this.setState({ searchField: e.target.value });
  };

  render() {
    const { monsters, searchField } = this.state;
    const filterMonsters = monsters.filter((monster) =>
      monster.name.toLowerCase().includes(searchField.toLowerCase()),
    );

    return (
      <div className="App">
        {/* <input type="search" placeholder="search monster" onChange={
          e=>this.setState({searchField: e.target.value},()=> console.log(this.state))
          }/> */}

        <h1>Monsters Rolodex Feb 2026</h1>
        <SearchBox
          placeholder="search monsters"
          handleChange={this.handleChange}
        />
        <CardList monsters={filterMonsters} />
      </div>
    );
  }
}
export default App;

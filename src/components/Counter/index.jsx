import { Component } from 'react'

class Counter extends Component {
    constructor(props){
        super(props);

        // Изначальное состояние
        this.state = {
            count: 0,
        };
    };

    // setState(изменение состояний) - Перерендеринг страницы.
    addCounter = () => {
        this.setState({count: this.state.count+1});
        // return this.state.count++;
    };

    reduceCounter = () => {
        this.setState({count: this.state.count-1});
    };
    
  render() {
    return (
      <>
        <div>
            {this.state.count}
        </div>
        <button onClick={this.reduceCounter}>-</button>
        <button onClick={this.addCounter}>+</button>
      </>
    );
  };
}


export default Counter

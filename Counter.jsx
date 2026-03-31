import React, { Component } from "react";
class CounterClass extends Component {
    constructor(props){
        super(props);
        this.state={
            count:0
        };
    }
    increment = () =>{
        this.setState({count:this.state.count +1});
    };
    render(){
        return(
            <div>
                <h2> class Component Counter</h2>
                <p>Count:{this.state.Count}</p>
                <button onclick={this.increment}>Increment</button>
            </div>
        );
    }
}
export default CounterClass;
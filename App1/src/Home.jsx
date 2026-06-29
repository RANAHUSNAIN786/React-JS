import React, { Component } from 'react'
import {About} from './About'

 class Home extends Component {
  render() {
    return (
      <div>
        <h1>Home Page</h1>
        <h1>My Name is {this.props.name}</h1>
        <h1>My Age is {this.props.age}</h1>
      </div>
    )
  }
}

export default Home
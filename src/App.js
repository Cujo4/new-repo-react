// import Counter from './Counter';
// import StopWatch from './components/StopWatch';
// import { Component } from 'react';
// import ViewPortParams from './components/ViewPortParams';
// import AnimalSlider from './components/Animal Slider';
import ThemeButton from './components/ThemeButton';
import UsersList from './components/UsersList';
import LoginForm from './components/LoginForm';
import UsersLoader from './components/UsersLoader';

// function App() {
//   return (
//     <div>
//       <Counter />
//     </div>
//   );
// }

// export default App;


// class App extends Component {
//   constructor(props) {
//     super(props)
  
//     this.state = {isVisible: true};
//   }
  
//   render () {
//     const {isVisible} = this.state;
//       return (
//         <>
//           {/* {isVisible && <AnimalSlider />} */}
//           {/* {isVisible && <StopWatch />} */}
//           {/* {isVisible && <ViewPortParams />} */}
//           {/* <button onClick={() => {this.setState({isVisible: !isVisible})}}>{isVisible?'Unmount':'Mount'}</button> */}
//         </>
//       );
// };  
  
// };

// export default App;

///////

// function App (props) {
//   return (
//     <>
//       <UsersList />;
//       <ThemeButton />;
//     </>
//   )
// };

// export default App;

// import { Component } from 'react';

// class App extends Component {
//   constructor(props) {
//     super(props)
  
//     this.state = {
//        isLight: true,
//     }
//   }

//   setTheme = () => {
//     const {isLight} = this.state;
//     this.setState({isLight: !isLight});
//   };
  
//   render() {
//     const {isLight} = this.state;

//     return (
//       <>
//         <ThemeButton isLight={isLight} changeTheme={this.setTheme} />;
//         <UsersList isLight={isLight} />;
//       </>
//     )
//   }
// }

// export default App;

/////////////////////////////////////////

// import React from 'react';

// const App = () => {
//   return (
//     <div>
//     <LoginForm />
//     </div>
//   );
// }

// export default App;

//////

import React from 'react';

const App = () => {
  return (
    <div>
    <UsersLoader />
    </div>
  );
}

export default App;



// import Counter from './Counter';
// import StopWatch from './components/StopWatch';
// import { Component } from 'react';
// import ViewPortParams from './components/ViewPortParams';
// import AnimalSlider from './components/Animal Slider';
// import ThemeButton from './components/ThemeButton';
// import UsersList from './components/UsersList';
// import LoginForm from './components/LoginForm';
// import UsersLoader from './components/UsersLoader';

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

// import React from 'react';

// const App = () => {
//   return (
//     <div>
//     <UsersLoader />
//     </div>
//   );
// }

// export default App;

/////////////////////////////////////////////////////////

                      // Практична //

                      // 1 //

// import React from 'react';
// // import ControlledComponents from './components/ControlledComponents';
// import UsersList from './components/ControlledComponents/UsersList';

// const users = [
//     {id: 1, firstName: 'Andrew', lastName: 'Volkov', age: 20, imgSrc: 'https://i.pinimg.com/736x/a7/08/b6/a708b616bb81cdb99232ebd6bfe868ea.jpg'},
//     {id: 2, firstName: 'Anna', lastName: 'Makeeva', age: 24, imgSrc: 'https://i.pinimg.com/1200x/a2/e4/72/a2e4721c8e277b4527bcbd05ec5c622d.jpg'},
//     {id: 3, firstName: 'Anton', lastName: 'Savenko', age: 31, imgSrc: 'https://i.pinimg.com/736x/71/9e/99/719e99636fb3491c68153c75dcf42fa7.jpg'},
// ];

// const App = () => {

//   return (
//     <>
//       <UsersList users={users}/>
//     </>
//   );  
// }

// export default App;


                          // 2 //

// import React from 'react';
// import SignUp from './components/SignUp'

// const App = () => {
//   return (
//     <div>
//       <SignUp />
//     </div>
//   );
// }

// export default App;

///////////////////

import AnimalSlider from './components/AnimalSlider'

const App = () => {
  return (
    <div>
      <AnimalSlider />
    </div>
  );
}

export default App;



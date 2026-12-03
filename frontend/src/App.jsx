// import { useEffect, useLayoutEffect } from "react"
// import { createStore } from 'redux'
import { Provider } from "react-redux"

// import CreateResume from './pages/CreateResume'
// import './App.css'
// import UseCallback from './excercises/UseCallback'
// import { AppProvider, useProfile } from "./excercises/Context"
import Test from "./pages/Test"
import { store } from './excercises/MyReduxToolkit'

/********************************************/
// import { createStore } from 'redux'

// const state = {
//     count: 0
// }

// function counterRedux(state={
//     count: 0
// }, action) {
//     switch (action.type) {
//         case 'INCREASE':
//             return {
//                 count: state.count + 1
//             }
//         case 'DECREASE':
//             return {
//                 count: state.count - 1
//             }
    
//         default:
//             return state
//     }
// }

// const store = createStore(counterRedux)

// store.dispatch({type: 'INCREASE'})
// store.dispatch({type: 'INCREASE'})
// store.dispatch({type: 'DECREASE'})

// console.log(store.getState())
/********************************************/

function App() {
  return (
    // <CreateResume />
    // <UseCallback />
    // <AppProvider>
    //   <Test />
    // </AppProvider>
    <Provider store={store}>
      <Test />
    </Provider>
  )
}

export default App

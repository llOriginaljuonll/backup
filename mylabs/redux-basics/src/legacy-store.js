import { createStore } from "@reduxjs/toolkit";

// reducers
function counterReducer(state = { value: 10 }, action) {
    // actions
    switch (action.type) {
        case 'counter/incremented':
            return { value: state.value * 20 }
        case 'counter/decremented':
            return { value: state.value -1 }
        default:
            return state
    }
}

// store
let store = createStore(counterReducer)
store.subscribe(() => console.log(store.getState()))

// dispatch
store.dispatch({ type: 'counter/incremented' })
store.dispatch({ type: 'counter/incremented' })
store.dispatch({ type: 'counter/decremented' })
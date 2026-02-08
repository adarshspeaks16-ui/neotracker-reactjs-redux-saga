import {createStore, applyMiddleware} from "redux";
import createSagaMiddleware from "redux-saga";
import {rootReducer} from "./reducers.js";

import watchAllSaga from "./sagawatcher.js";

//saga middleware 
const sagaMiddleware = createSagaMiddleware();

// Load initial state from localStorage if available
const savedWishlist = localStorage.getItem('wishlist');
const initialState = {
	wishlist: {
		items: savedWishlist ? JSON.parse(savedWishlist) : [],
		loading: false
	}
};

//create store and apply saga middleware with initial state
const store = createStore(rootReducer, initialState, applyMiddleware(sagaMiddleware));

// run saga watcher
sagaMiddleware.run (watchAllSaga);

export default store;

function dateReducer(state=undefined, action){
	switch (action.type){
		case "UPDATE_DATE" :
			return action.newDate

		default:
			return state
	}
}

function isFetchingNEOsReducer(state=false, action){
	switch(action.type){
		case "FETCH_NEOS_TRUE" :
			return action.isFetching 

		case "FETCH_NEOS_FALSE" :
			return action.isFetching

		default : 
			return state 
	}
}

function errorFetchNEOSReducer(state=false, action){
	switch (action.type){
		case "ERROR_FETCH_NEOS_TRUE" : 
			return action.errorFetchingNEOS

		case "ERROR_FETCH_NEOS_FALSE" : 
			return action.errorFetchingNEOS

		default : 
			return state
	}
}

function neosDetailReducer(state={}, action){
	switch (action.type) {
		case "UPDATE_NEOS_DETAIL":
			return action.neosDetail 

		default : 
			return state 
	}
}

function authReducer(state={user: null, loading: false, error: null}, action){
	switch (action.type) {
		case "SET_USER":
			return {
				user: action.user,
				loading: false,
				error: null
			}
		case "CLEAR_USER":
			return {
				user: null,
				loading: false,
				error: null
			}
		case "SET_AUTH_LOADING":
			return {
				...state,
				loading: action.isLoading
			}
		case "SET_AUTH_ERROR":
			return {
				...state,
				error: action.error
			}
		default:
			return state
	}
}

function wishlistReducer(state={items: [], loading: false}, action){
	switch (action.type) {
		case "SET_WISHLIST":
			const newWishlist1 = action.wishlist || [];
			localStorage.setItem('wishlist', JSON.stringify(newWishlist1));
			return {
				items: newWishlist1,
				loading: false
			}
		case "ADD_TO_WISHLIST":
			const newItems1 = [...state.items, action.asteroid];
			localStorage.setItem('wishlist', JSON.stringify(newItems1));
			return {
				...state,
				items: newItems1
			}
		case "REMOVE_FROM_WISHLIST":
			const filteredItems = state.items.filter(item => item.id !== action.asteroidId);
			localStorage.setItem('wishlist', JSON.stringify(filteredItems));
			return {
				...state,
				items: filteredItems
			}
		case "SET_WISHLIST_LOADING":
			return {
				...state,
				loading: action.isLoading
			}
		default:
			return state
	}
}

function rootReducer(state={}, action){
	return {
		date : dateReducer(state.date, action),
		isFetchingNEOs : isFetchingNEOsReducer(state.isFetchingNEOs, action),
		errorFetchNEOS : errorFetchNEOSReducer(state.errorFetchNEOS, action),
		neosDetail : neosDetailReducer(state.neosDetail, action),
		auth : authReducer(state.auth, action),
		wishlist : wishlistReducer(state.wishlist, action),
	}
}

export {rootReducer};

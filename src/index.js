import React from "react";
import ReactDOM from "react-dom";

import App from "./frontend/App.js";

import {Provider} from "react-redux";
import store from "./backend/reduxstore.js";	

ReactDOM.render(
		
		<Provider store={store} >
			<App />
		</Provider>,
		
		document.getElementById("root")

	);
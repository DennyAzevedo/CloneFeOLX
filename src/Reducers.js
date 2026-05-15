import { combineReducers } from "redux"
import userReducer from './reducers/userReducer'

// combineReducers separa o estado global por areas da aplicacao.
export default combineReducers({
	user:userReducer
})
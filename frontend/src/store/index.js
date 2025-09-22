import {createStore , compose , applyMiddleware} from 'redux'
import rootReducer from '../reducers'
import { thunk } from 'redux-thunk'
import { composeWithDevTools } from '@redux-devtools/extension';
const store = createStore(
    rootReducer,
    compose(
        applyMiddleware(thunk),
        composeWithDevTools(applyMiddleware(thunk))
    )
)
export default store;
import { configureStore, combineReducers } from '@reduxjs/toolkit'
import storage from 'redux-persist/lib/storage'
import { persistStore, persistReducer } from 'redux-persist'

import authUser from './slice/user/auth-user'
import allUser from './slice/user/all-users'
import notification from './slice/notification/notification-slice'
import singleBlog from './slice/blog/single-blog'


// Redux Persist configuration for specific slices
const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['authUser', 'singleBlog'] // Only persist these slices
}

// Combine all the reducers
const rootReducer = combineReducers({
  authUser: authUser,
  allUser: allUser,
  notification: notification,
  singleBlog: singleBlog
})

// Persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer)

// Create the store
const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE','persist/PURGE'] // Ignore redux-persist actions
      }
    })
})

// Setup persistor
export const persistor = persistStore(store)
export default store

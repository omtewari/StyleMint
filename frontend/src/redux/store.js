import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import productReducer from './ProductSlice';
import brandReducer from './BrandSlice'
 import cartReducer from './cartSlice';
import categoryReducer from './CategorySlice'
import wishlistReducer from './WishListSlice';
import authReducer from './AuthSlice';
import OrderReducer from './OrderSlice';
import PaymentReducer from './PaymentSlice';

const rootReducer = combineReducers({
  products: productReducer,
  brand: brandReducer,
   category: categoryReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
    auth: authReducer,
    order:OrderReducer,
    payment:PaymentReducer,
 
});

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['cart','wishlist'], 
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
});

const persistor = persistStore(store);

export { store, persistor };

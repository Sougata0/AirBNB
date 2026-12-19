# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
>>>>>>> 57b6320 (setup the redux)


=========================================================
to create any react redux project--------------------------
-> npm create vite .
then go through the process names and all------------------
-> npm i
-> npm run dev
==========================================================
now you can erase all the css and the app.jsx file 
then download the redux toolkit------------------------------
-> npm install @reduxjs/toolkit react-redux
===========================================================
make a folder inside src, named it "redux"
make a file "store.js" inside the "redux" folder
=====================
now to make store available everywhere do this :
go to main file called "main.jsx"  then wrap the <App> like this : 
    <provider store={store}>
      <App />
    </provider>

done for now
========================================

folder structure : 1.api 2.components 3.pages inside src folder

.env file outside src folder;
store all the api 'keys' inside .env file

inside api make a file call   "mediaApi.js"  
  import axios from 'axios'
  const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY
  then make a function to fetch the api

========================================

come to store.js 
//at first we will 
import {configureStore} from '@reduxjs/toolkit'

//then
export const store = configureStore({
  //inside this we will have all the reducers 
  reducer:{

  }
})

========================================
into Slice...

When creating a Redux slice:

name → What feature am I managing?
initialState → What data does this feature need?
reducers → How can that data change?

export all the properties inside reducer

then export the reducer default

and yes don't forget to import searchSlice in store.js

========================================

searchBar----

use of useDispatch()............!!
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

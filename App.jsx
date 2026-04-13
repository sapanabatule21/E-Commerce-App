import "./App.css";
import AppRoutes from "./routes/AppRoutes";
import { auth } from "./services/firebase";

function App() {
  console.log("Firebase Auth : ", auth);
   return (
    <>
      {/* BACKGROUND EFFECT */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 bg-gray-50">

        
        <div className="absolute w-96 h-96 bg-gray-300 rounded-full blur-3xl opacity-40 top-10 left-10"></div>

       
        <div className="absolute w-96 h-96 bg-gray-400 rounded-full blur-3xl opacity-30 bottom-10 right-10"></div>

        
        <div className="absolute w-96 h-96 bg-green-50 rounded-full blur-3xl opacity-60 top-1/2 left-1/3"></div>

      </div>

      <AppRoutes />
    </>
  );
}
export default App;

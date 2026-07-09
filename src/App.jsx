import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Header from "./components/Header";
import AlarmComponent from "./components/Alarm/AlarmComponent";
import Schedule from './components/Schedule/Schedule';


function App () {
    return(
        <>
            <Header />
            <main className="main">
                <AlarmComponent/>  
                <Schedule /> 
            </main>

            <ToastContainer position="bottom-right" autoClose={1000} />
        </>
    )
}

export default App
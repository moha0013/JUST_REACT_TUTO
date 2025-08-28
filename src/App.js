//import logo from './logo.svg';
import './App.css';
import EnromentForm from "./EnromentForm";
import {useState} from "react";
import EnrolList from "./EnroList.js";

const  App = () => {

    const [program, setProgram] = useState("UG");
    const handleChange = (event) => {
        setProgram(event.target.value);
        setIsUGChecked(!isUGChecked);
        if (isRestoreSeats) {
            event.target.value === "UG"
                ? setPgSeats(pgSeats + 1)
                : setUgSeats(ugSeats + 1);
            setIsRestoreChecked(false);
        }
    };

    const [ugSeats, setUgSeats] = useState(60);
    const [pgSeats, setPgSeats] = useState(40);

    const [action, setAction] = useState("");
    const [selItemId, setSelItemId] = useState("");

    const updatedSeats = (updateValue) => {
        if (program === "UG") {
            setUgSeats(updateValue);
        }
        else {
            setPgSeats(updateValue);
        }
    }

    const [studentDetails, setStudentDetails] = useState({});

    const handleItemSelection = (action, id) => {
        console.log(action+" "+id)
        setAction(action);
        setSelItemId(id);
    }

    const restoreSeats = (pgm) =>
    {
        pgm === "UG" ?setUgSeats(ugSeats+1) : setPgSeats(pgSeats+1);
        setAction("");
    }
    const [isUGChecked, setIsUGChecked] = useState(true);
    const [isRestoreSeats, setIsRestoreChecked] = useState(false);
    const setSelectedProgram = (program) => {
        program === "UG" ? setIsUGChecked(true) : setIsUGChecked(false);
        setProgram(program);
        setIsRestoreChecked(true);
    }

  return (
    <div className="App">
        <div className="programs">
            <h3 className="title">Student Enrolment Form</h3>
            <ul className="ulEnrol">

                <li className="parentLabels" onChange={handleChange}>
                    <input
                        type="radio"
                        value="UG"
                        name="programGroup"
                        checked={isUGChecked}
                    />
                    Undergraduate
                    <input
                        type="radio"
                        className="radioSel"
                        value="PG"
                        name="programGroup"
                        checked={!isUGChecked}
                    />
                    Postgraduate
                </li>
                <li>
                    <label className="parentLabels">
                        Remaining {program} Seats - {program === "UG" ? ugSeats : pgSeats}
                    </label>
                </li>
            </ul>
        </div>


    <EnromentForm choseProgram={program}
                  setUpdatedSeats={updatedSeats}
                  currentSeat={program === "UG" ? ugSeats : pgSeats}
                  setStudentDetails={setStudentDetails}
                  handleItemSelection={handleItemSelection}
                  setSelectedProgram={setSelectedProgram}
    />
        <EnrolList studentDetails={studentDetails} setStudentDetails={setStudentDetails}

                   selectedItemId={selItemId}
                   action={action}
                   restoreSeats ={restoreSeats}/>
    </div>
  );
}

export default App;

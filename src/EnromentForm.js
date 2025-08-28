import {useState} from "react";
import {MdEdit, MdDelete} from "react-icons/md";


const EnromentForm = (props) => {

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");


    function handleInputReset(fname, lname, email) {
        setFirstName(fname);
        setLastName(lname);
        setEmail(email);

    }

    const handleClickCancel = (event) =>
    {
        handleInputReset("","","");
        setBtnValue("Enrol");
        event.preventDefault();
    }

    const handleClick = (e) => {
        handleInputReset("", "", "")
        props.setUpdatedSeats(props.currentSeat - 1);
        const randomKey = Math.floor(1000 + Math.random() * 9000);
        let id = randomKey;
        setStudentID(randomKey);
        id = btnValue === "Enrol" ? randomKey : studentID;
        props.setStudentDetails({
            key:id,
            fname:firstName,
            lname:lastName,
            program:props.choseProgram,
            email:email,
            edit:<MdEdit className="actionIcon"  onClick={() => handleEdit(id,props.choseProgram)} />,
            delete:<MdDelete className="actionIcon" onClick={() => props.handleItemSelection("deleted", id)}/>
        })
        setBtnValue("Enrol");
        e.preventDefault();
    }

    const handleInputChange = (setInput, e) => {
        setInput(e.target.value);
    }

    const [btnValue, setBtnValue] = useState("Enrol");

    const [studentID, setStudentID] = useState(0);

    const handleEdit = (stId,program) => {
        console.log(studentID + "handle edit" + program);
        handleInputReset(firstName, lastName, email);
        setStudentID(stId);
        setBtnValue("Update");
        props.setSelectedProgram(program);

    };


    return (
        <div>
        <div className="enrolContainer">
            <form className="enrolForm" name="enrolForm">
                <ul className="ulEnrol">

                 <li>
                    <label id=" firstname"></label>
                    <input
                    type=" text"
                    id=" firstName"
                    name=" firstName"
                    placeholder=" Enter First Name"
                    className=" inputFields"
                    value={firstName}
                    onChange={ (event) => handleInputChange(setFirstName,event)}
                    />
                 </li>

                 <li>
                    <label id=" lastname"></label>
                    <input
                    type=" text"
                    name=" lastname"
                    id=" lastName"
                    placeholder=" Enter last Name"
                    className=" inputFields"
                    value={lastName}
                    onChange={ (event) => handleInputChange(setLastName,event)}
                    />
                 </li>

                 <li>
                    <label id="email"></label>
                    <input
                    type="text"
                    name="email"
                    id="email"
                    placeholder="Enter email"
                    className=" inputFields"
                    value={email}
                    onChange={ (event) => handleInputChange(setEmail,event)}
                    />
                 </li>

                    <li id=" btnEnrol-btn">
              <input
                type=" submit"
                id=" btnEnrol"
                name=" Enrol"
                alt=" Enrol"
                value={btnValue}
                className="btn"
                onClick={handleClick}
              />

                        <input
                            type="submit"
                            id="btnCancel"
                            name="Cancel"
                            className="btn"
                            alt="Cancel"
                            value="Cancel"
                            onClick={handleClickCancel}
                        />

           </li>


            </ul>
        </form>
        </div>
        </div>
        );

}

export default EnromentForm;
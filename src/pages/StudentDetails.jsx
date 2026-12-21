import { useParams,Link } from "react-router-dom";
function StudentDetails({students}){
    // /students/45
    // get the student id from the url

    const {id}=useParams();
    // find the student whos id mathces the url

//     const students = [
//   { id: 1, name: "Arun" },
//   { id: 2, name: "Priya" },
//   { id: 3, name: "Kumar" }
// ];


    const student=students.find((items)=>items.id===Number(id));
    if(!student){
        return(
            <div className="student-details-not-found">
                <h2>student not found</h2>
                <Link to='/students'>back to student</Link>
            </div>
        ); 
      
    }
    return(
        <div className="student-details">
            <h1>student details</h1>
            <p>id:{student.id}</p>
            <p>name:{student.name}</p>
            <p>email:{student.email}</p>
            <p>course:{student.course || "not asssigned"}</p>
            <p>phone:{student.phone}</p>
            <Link to='/students'>back to student</Link>
        </div>
    );

}
export default StudentDetails;
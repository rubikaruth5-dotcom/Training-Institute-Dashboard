function CourseCard ({name, inspector, price}) {
    return (
        <div className="Course-Card">
            <h1>{name}</h1>
            <p>inspector: {inspector}</p>
            <h3>fees:₹{price}</h3>
        </div>
    );
}
export default CourseCard;
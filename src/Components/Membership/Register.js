const Register = () => {
return (
    <div>
        <h1>Register</h1>
        <hr></hr>
        <table>
            <tr>
                <td>First Name</td>
                <td><input type="text" name="firstName"></input></td>
            </tr>
            <tr>
                <td>Last Name</td>
                <td><input type="text" name="lastName"></input></td>
            </tr>
            <tr>
                <td>Email</td>
                <td><input type="email" name="email"></input></td>
            </tr>
            <tr>    
                <td>Contact Number</td>
                <td><input type="text" name="contactNumber"></input></td>
            </tr>
            <tr>
                <td>Age</td>
                <td><input type="text" name="age"></input> </td>
            </tr>
            <tr>
                <td></td>
                <td><button type="submit">Register</button></td>
            </tr>
        </table>    
        
    </div>
  );

}
export default Register;
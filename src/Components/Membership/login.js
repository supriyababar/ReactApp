function Login(){
return (
    <div>
        <h1>Login</h1>
        <hr></hr>
        <table>
            <tr>
                <td>Username</td>
                <td><input type="text" name="username"></input></td>
            </tr>
            <tr>
                <td>Password</td>
                <td><input type="password" name="password"></input></td>
            </tr>
            <tr>
                <td></td>
                <td><button type="submit">Login</button></td>
            </tr>
        </table>    
        
    </div>
  );

}
export default Login;
function ConditionalRender() {
    const isLoggedIn=true;
    return (
        <div>
        {isLoggedIn ?<h2>Welcome User</h2>:<h2>please Login</h2>}
        </div>
    );
}
export default ConditionalRender;
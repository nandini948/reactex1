
function CounterFunction() {
    let Count=0;
    const increment = () => {
        Count++
    console.log(Count);
};
return (
    <div>
        <h2>Functional Counter (Without State)</h2>
        <button onClick={increment}>Increment</button>
    </div>
);
}
export default CounterFunction;

function Time() {
  let ime = new Date().toLocaleTimeString();
  return (
    <div className="time">
      <h3 className="lead"> this is the current time {ime}: </h3>
    </div>
  );
}
export default Time;

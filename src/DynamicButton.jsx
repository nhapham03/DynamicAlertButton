function AlertButton({ message, children }) {
  return (
    <div>
      <h3>Alert Button Component</h3>
      <button onClick={() => alert(message)}>{children}</button>
    </div>
  );
}
export default AlertButton;

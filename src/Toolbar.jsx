import AlertButton from "./DynamicButton";

function Toolbar() {
  const buttons = [
    { id: 1, message: "Downloading!", children: "Download File" },
    { id: 2, message: "Sharing!", children: "Share Document" },
    { id: 3, message: "Uploading!", children: "Upload File" },
    { id: 4, message: "Deleting!", children: "Delete File" },
  ];

  return (
    <div>
      {buttons.map((btn) => (
        <AlertButton
          key={btn.id} // important for React lists
          message={btn.message}
        >
          {btn.children}
        </AlertButton>
      ))}
    </div>
  );
}

export default Toolbar;

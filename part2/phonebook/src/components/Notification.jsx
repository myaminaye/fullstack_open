const Notification = ({ message }) => {
  if (!message.message) {
    return null;
  }

  return (
    <div className={message.type === "error" ? "error" : "noti"}>
      {message.message}
    </div>
  );
};

export default Notification;
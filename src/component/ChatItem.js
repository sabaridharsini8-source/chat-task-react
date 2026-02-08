function ChatItem(props) {
  return (
    <div className="chat-item">
      <img src={props.img} alt="profile" className="avatar" />

      <div className="chat-content">
        <h4>{props.name}</h4>
        <p>{props.message}</p>
      </div>

      <div className="chat-right">
        <span className="time">{props.time}</span>
        <span className="star">★</span>
      </div>
    </div>
  );
}

export default ChatItem;
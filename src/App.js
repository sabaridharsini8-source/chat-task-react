import "./style.css";
import ChatItem from "./component/ChatItem";
import SearchBar from "./component/SearchBar";

function App() {
  var chats = [
    {
      id: 1,
      name: "Jessica Koel",
      message: "Hey, Joel! I here to help you out please...",
      time: "11:26",
      img: "https://i.pravatar.cc/150?img=47"
    },
    {
      id: 2,
      name: "Komeial Bolger",
      message: "I will send you all documents as soon as...",
      time: "12:26",
      img: "https://i.pravatar.cc/150?img=12"
    },
    {
      id: 3,
      name: "Tamaara Suiale",
      message: "Are you going to business trip next week",
      time: "8:26",
      img: "https://i.pravatar.cc/150?img=32"
    },
    {
      id: 4,
      name: "Sam Nielson",
      message: "I suggest to start new business soon",
      time: "9:15",
      img: "https://i.pravatar.cc/150?img=22"
    },
    {
      id: 5,
      name: "Caroline Nexon",
      message: "We need to start new research center",
      time: "10:40",
      img: "https://i.pravatar.cc/150?img=5"
    }
  ];

  return (
    <div className="container">
      <SearchBar />

      {chats.map(function (chat) {
        return (
          <ChatItem
            key={chat.id}
            name={chat.name}
            message={chat.message}
            time={chat.time}
            img={chat.img}
          />
        );
      })}
    </div>
  );
}

export default App;
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { GiPharoah } from "react-icons/gi";
import axios from "axios";
import "../styles/chatbot.css";

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Welcome! Rate the places you've visited." },
  ]);
  const [selectedGov, setSelectedGov] = useState("");
  const [selectedRate, setSelectedRate] = useState("");
  const [museums, setMuseums] = useState([]);
  const [error, setError] = useState(null);
  const [typingMessage, setTypingMessage] = useState("");
  const stored_user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const chatBodyRef = React.useRef(null);

useEffect(() => {
  if (chatBodyRef.current) {
    chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
  }
}, [messages, typingMessage]);
  
  useEffect(() => {
    fetchMuseums();
  }, []);

  const fetchMuseums = async () => {
    try {
      const response = await axios.get("http://localhost:5000/museum/all");
      if (response.data.error) {
        throw new Error(response.data.error);
      }
      setMuseums(response.data);
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    }
  };

  const handleSubmit = async () => {
    if (!selectedGov || !selectedRate) return;

    const userText = `Rated ${selectedGov} as ${selectedRate}/5`;
    const newMessages = [...messages, { sender: "user", text: userText }];
    setMessages(newMessages);

    try {
      const res = await axios.post(
        "http://localhost:5000/model/recommend",
        {
          placeName: selectedGov,
          rating: Number(selectedRate),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const recs = res.data?.recommendations || [];

      const uniqueRecs = [];
      const seenIds = new Set();

      for (const place of recs) {
        const id = place.place_id || place._id || place.name;
        if (!seenIds.has(id)) {
          seenIds.add(id);
          uniqueRecs.push(place);
        }
      }



      //for animation
      const animateBotReply = (fullText) => {
        setTypingMessage("");
        let index = 0;

        const interval = setInterval(() => {
          setTypingMessage((prev) => prev + fullText.charAt(index));
          index++;

          if (index >= fullText.length) {
            clearInterval(interval);
            setMessages((prev) => [...prev, { sender: "bot", text: fullText }]);
            setTypingMessage("");
          }
        }, 10); // To handle timme 
      };


      let botReply = "Thanks! You may also like to visit:\n\n";
      if (uniqueRecs.length > 0) {
       botReply = "تم استلام تقييمك! نقترح عليك زيارة الأماكن التالية:\n\n";
        for (const place of uniqueRecs) {
          botReply += `📍 *${place.name}*\n`;
          botReply += `• النوع: ${place.type || "غير محدد"}\n`;
          botReply += `• الموقع: ${place.location || "غير معروف"}\n`;
          botReply += `• الوصف: ${place.description || "لا يوجد وصف"}\n`;
          botReply += `----------------------\n`;
        }

      } else {
        botReply = "شكراً! يبدو أنك قمت بتقييم جميع الأماكن المتاحة.";
      }

      //for animation
     animateBotReply(botReply);
    // setMessages((prev) => [...prev, { sender: "bot", text: botReply }]);

      setSelectedGov("");
      setSelectedRate("");
    } catch (err) {
      console.error("Rating failed", err);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Something went wrong. Try again." },
      ]);
    }
  };

  return (
    <div className="chatbot-app">
      <div className="chatbot-layout">
        <aside className="chat-sidebar">
          <div className="sidebar-header">
            <button className="home-button" onClick={() => navigate("/")}>🏠 Home</button>
          </div>
          <h2>Artharna</h2>
        </aside>

        <div className="chat-main">
          <div className="chat-header">Recommendation Assistant</div>
            <div className="chat-body" ref={chatBodyRef}>
          {messages.map((msg, i) => (
            <div key={i} className={`chat-msg ${msg.sender}`}>
              <div className="chat-avatar">
                {msg.sender === "bot" ? (
                  <GiPharoah />
                ) : (
                  stored_user?.firstName?.charAt(0).toUpperCase() +
                  stored_user?.lastName?.charAt(0).toUpperCase()
                )}
              </div>
              <div className="chat-bubble">
                {msg.text.split("\n").map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </div>
            </div>
          ))}
          {typingMessage && (
              <div className="chat-msg bot">
                <div className="chat-avatar">
                  <GiPharoah />
                </div>
                <div className="chat-bubble">
                  {typingMessage}
                </div>
              </div>
            )}
          </div>

          <div className="chat-input">
            <select value={selectedGov} onChange={(e) => setSelectedGov(e.target.value)}>
              <option value="">Select place</option>
              {museums.map((museum, i) => (
                <option key={i} value={museum.name}>{museum.name}</option>
              ))}
            </select>

            <select value={selectedRate} onChange={(e) => setSelectedRate(e.target.value)}>
              <option value="">Rate (1–5)</option>
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>

            <button onClick={handleSubmit} disabled={!selectedGov || !selectedRate}>
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

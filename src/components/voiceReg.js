import React,{useState,useEffect} from "react";
import axios from "axios";


const VoiceReg = (props)=>{
    const [text, setText] = useState();
    const [voiceSearch, setvoiceSearch] = React.useState(false); 
    const [start,setStart] = React.useState(false);
    const [response,setResponse] = useState()
    const [generator, setGenerator] = useState(null);
    const [loading, setLoading] = useState(true);
    const [message,setMessage] = useState("")

    const API_KEY = "1dgs6iiHsBAsZ42E9wIb17jfBicvdbj0tEzcwONI"
    let speech;

    if (window.webkitSpeechRecognition) {
        const SpeechRecognition = window.webkitSpeechRecognition;
        speech = new SpeechRecognition();
        speech.continuous = true;
        speech.interimResults = false;
    } else {
        speech = null;
    }

    const getAIResponse = async (text) => {
        console.log('coming to AI api',text)
        try {
          const res = await axios.post(
            "https://api.cohere.ai/v2/chat",
            {
              model: "command-a-03-2025", // free tier model
              messages: [
                {
                  role: "user",
                  content: text.trim(),
                },
              ],
              max_tokens: 100,
            },
            {
              headers: {
                Authorization: `BEARER ${API_KEY}`,
                "Content-Type": "application/json",
              },
            }
          );
      
          const data = res.data;
          console.log('response of API',data);
      
          if (data.message.content && data.message.content[0].text) {
            setMessage(data.message.content[0].text);
            speak(data.message.content[0].text);
            // Optional: Speak it aloud
            // const synth = window.speechSynthesis;
            // const utter = new SpeechSynthesisUtterance(data.generations[0].text);
            // synth.speak(utter);
          } else {
            setMessage("⚠️ No response from AI");
          }
        } catch (err) {
          console.error(err);
        //   setResponse("❌ Error fetching AI response");
        }
      };

    
    useEffect(() => {
        if (!speech) {
            return;
        }
        let silenceTimeout;
        let initialTimeout;
        const startListening = () => {
            speech.start();
            clearTimeout(silenceTimeout);
            // initialTimeout = setTimeout(() => {
            //     props.setvoiceSearch(false);
            // }, 5000);
        };
        const stopListening = () => {
            speech.stop();
            setvoiceSearch(false);
        };
        speech.onresult = event => {
            // clearTimeout(initialTimeout); // Clear the initial timeout when the user starts speaking
            setText(event.results[event.results.length - 1][0].transcript);
            clearTimeout(silenceTimeout);
            silenceTimeout = setTimeout(stopListening, 500);
        };

        speech.onspeechend = () => {
            clearTimeout(silenceTimeout);
            silenceTimeout = setTimeout(stopListening, 500);
        };

        speech.onerror = (event) => {
            if (event.error === 'no-speech' || event.error === 'audio-capture') {
                stopListening();
            }
        };
        if (voiceSearch) {
            startListening();
        } else {
            stopListening();
        }
        return () => {
            clearTimeout(silenceTimeout);
            // clearTimeout(initialTimeout);
            speech.stop();
        };
    }, [voiceSearch]);

    const handleVoiceCommand = (command) => {

        getAIResponse(command)
       
        if (command.includes("time")) {
          const now = new Date();
          const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          setMessage(timeString)
          speak(`The current time is ${timeString}`);
        } else if (command.includes("search") || command.includes("find") || command.includes("look for")) {
          const query = command.replace(/search|find|look for/g, '').trim();
          setMessage(query)
          speak(`We are searching for ${query}`);
          console.log("Triggering search for:", query);
          // Call your actual search function here
        } else {
          speak("Sorry, I didn't understand that.");
        }
      };

      

    useEffect(() => {
        if (voiceSearch && text) {
            handleVoiceCommand(text);
            localStorage.setItem("searchText",text);
            setTimeout(() => {
                setvoiceSearch(false);
                setStart(false);
                // history.push(`/saraSearch?query=${(text)}`);
            }, 1500);
        }
    }, [text]);

    const handleMicClick = () => {
        console.log('coming here');
        setvoiceSearch(true);
        setStart(true);
      };

      const speak = (message) => {
        const synth = window.speechSynthesis;
        const utter = new SpeechSynthesisUtterance(message);
        const voices = synth.getVoices();
        const femaleVoice = voices.find(voice =>
            voice.name.toLowerCase().includes('female') ||
            voice.name.toLowerCase().includes('samantha') || // macOS
            voice.name.toLowerCase().includes('google us english') || // Chrome
            voice.gender === 'female' // if supported
        );

        if (femaleVoice) {
            utter.voice = femaleVoice;
        }
        synth.speak(utter);
      };

      


    return (
        <div>
            <p>{text}</p>
            <p>{message}</p>
            <div 
                style={{marginTop: "6px", cursor: "pointer",display:'flex',justifyContent:'end',paddingRight:'20px'}}
                onClick={()=>handleMicClick()}
              >
                <button>start speech</button>
                
              </div>
        </div>
    )
}

export default VoiceReg
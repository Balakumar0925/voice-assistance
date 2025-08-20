import React,{useState,useEffect} from "react";
import { pipeline ,env} from "@xenova/transformers";


const VoiceReg = (props)=>{
    const [text, setText] = useState();
    const [voiceSearch, setvoiceSearch] = React.useState(false); 
    const [start,setStart] = React.useState(false);
    const [response,setResponse] = useState()
    const [generator, setGenerator] = useState(null);
    const [loading, setLoading] = useState(true);
    let speech;

    if (window.webkitSpeechRecognition) {
        const SpeechRecognition = window.webkitSpeechRecognition;
        speech = new SpeechRecognition();
        speech.continuous = true;
        speech.interimResults = false;
    } else {
        speech = null;
    }

    useEffect(() => {
        const loadModel = async () => {
          // Allow fetching model files remotely (from Hugging Face)
          env.allowLocalModels = false;
          env.allowRemoteModels = true;
    
          const gen = await pipeline(
            "text2text-generation",
            "Xenova/flan-t5-small"
          );
          setGenerator(()=>gen);
        };
    
        loadModel();
      }, []);
    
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
        askAI(command)
        // if (command.includes("time")) {
        //   const now = new Date();
        //   const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        //   speak(`The current time is ${timeString}`);
        // } else if (command.includes("search") || command.includes("find") || command.includes("look for")) {
        //   const query = command.replace(/search|find|look for/g, '').trim();
        //   speak(`We are searching for ${query}`);
        //   console.log("Triggering search for:", query);
        //   // Call your actual search function here
        // } else {
        //   speak("Sorry, I didn't understand that.");
        //}
      };

      const askAI = async (question) => {
        console.log('gen',generator)
        if (!generator) return;
        const result = await generator(question, { max_length: 100 });
        const reply = result && result[0] && result[0].generated_text || "I don't know.";
        console.log('reply and response',result,reply)
        setResponse(reply);
        speak(reply);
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
            <p>{response}</p>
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
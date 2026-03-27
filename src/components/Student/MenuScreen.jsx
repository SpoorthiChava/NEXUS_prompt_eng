import React, { useState, useMemo, useRef } from 'react';
import { useAppContext } from '../../context/AppContext';
import { ArrowLeft, Search, Mic, ShoppingCart, Plus, Minus, Loader2 } from 'lucide-react';

const MenuScreen = () => {
  const { 
    canteens, selectedCanteenId, menuItems, 
    cart, updateCart, navigate, goBack 
  } = useAppContext();

  const [searchQuery, setSearchQuery] = useState('');
  
  // -- Voice Ordering State --
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [recognizedText, setRecognizedText] = useState('');
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const canteen = canteens.find(c => c.id === selectedCanteenId);
  const items = useMemo(() => {
    return menuItems.filter(item => {
      if (item.canteenId !== selectedCanteenId) return false;
      if (!searchQuery) return true;
      const term = searchQuery.toLowerCase();
      return item.name.toLowerCase().includes(term) || item.description.toLowerCase().includes(term);
    });
  }, [menuItems, selectedCanteenId, searchQuery]);

  // -- Voice Recording Logic --
  const handleVoiceClick = async () => {
    if (isRecording) {
      // Stop recording
      if (mediaRecorderRef.current) {
        mediaRecorderRef.current.stop();
      }
      setIsRecording(false);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const mimeType = mediaRecorder.mimeType || 'audio/webm';
        const audioBlob = new Blob(audioChunksRef.current, { type: mimeType });
        // Stop all tracks to release mic
        stream.getTracks().forEach(track => track.stop());
        await processAudioWithGemini(audioBlob, mimeType);
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecognizedText('Listening...');
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("Could not access microphone.");
    }
  };

  const processAudioWithGemini = async (audioBlob, sourceMimeType) => {
    setIsProcessing(true);
    setRecognizedText('Processing voice...');
    
    try {
      // Convert Blob to Base64
      const reader = new FileReader();
      reader.readAsDataURL(audioBlob);
      reader.onloadend = async () => {
        const base64Audio = reader.result.split(',')[1];
        const rawMime = sourceMimeType.split(';')[0];
        const apiMimeType = ['audio/webm', 'audio/mp3', 'audio/wav', 'audio/ogg', 'audio/mp4'].includes(rawMime) ? rawMime : 'audio/webm';
        
        // Prepare context
        const menuContext = items.map(i => `{ id: "${i.id}", name: "${i.name}" }`).join(', ');
        
        const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
        const modelName = import.meta.env.VITE_GEMINI_MODEL || 'gemini-2.5-flash';
        
        if (!apiKey) {
          setRecognizedText('API Key missing. Setup VITE_GEMINI_API_KEY in .env and restart server.');
          setIsProcessing(false);
          return;
        }

        const prompt = `You are an AI assistant for a canteen ordering system.
The user's voice input has been provided. 
Available menu items: [${menuContext}]

1. Transcribe the user's order.
2. Figure out which menu items they want to add or set the quantity for. If they want to remove an item, set its quantity to 0. If they just say an item name and nothing else, assume quantity 1.
3. Return ONLY a valid JSON object matching this schema:
{
  "text": "Transcribed text what the user said",
  "orders": [
    { "id": "matched_item_id", "quantity": 1 }
  ]
}
If no food items from the menu are mentioned in the audio, return orders as [].`;

        try {
          const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{
                parts: [
                  { text: prompt },
                  { inline_data: { mime_type: apiMimeType, data: base64Audio } }
                ]
              }],
              generationConfig: {
                responseMimeType: "application/json"
              }
            })
          });

          const data = await response.json();
          
          if (!response.ok) {
            console.error("Gemini API Error:", data);
            setRecognizedText(`API Error: ${data.error?.message || response.statusText}`);
            setIsProcessing(false);
            return;
          }
          
          if (data.candidates && data.candidates[0].content.parts[0].text) {
            const resultText = data.candidates[0].content.parts[0].text.trim();
            try {
              const parsed = JSON.parse(resultText);
              setRecognizedText(parsed.text || 'Understood successfully.');
              
              // Update cart programmatically
              if (parsed.orders && Array.isArray(parsed.orders)) {
                let itemsUpdated = 0;
                parsed.orders.forEach(order => {
                  const currentQty = cart[order.id] || 0;
                  const change = order.quantity - currentQty;
                  if (change !== 0) {
                    updateCart(order.id, change);
                    itemsUpdated++;
                  }
                });
                if (itemsUpdated === 0 && parsed.orders.length > 0) {
                  setRecognizedText(parsed.text + ' (Cart is already up-to-date)');
                }
              }
            } catch (e) {
              console.error("Failed to parse JSON from Gemini:", resultText, e);
              setRecognizedText("Sorry, I didn't quite catch that ordered items format.");
            }
          } else {
            setRecognizedText("Could not understand the audio correctly.");
          }
        } catch (fetchErr) {
          console.error("Fetch implementation error:", fetchErr);
          setRecognizedText(`Network Error: ${fetchErr.message}`);
        }
        setIsProcessing(false);
      };
    } catch (err) {
      console.error(err);
      setRecognizedText("Error processing audio data.");
      setIsProcessing(false);
    }
  };

  const totalCartItems = Object.values(cart).reduce((a, b) => a + b, 0);

  if (!canteen) return null;

  return (
    <div className="screen">
      <div className="header">
        <button onClick={goBack}>
          <ArrowLeft size={24} color="var(--text)" />
        </button>
        <div>{canteen.name}</div>
        <button onClick={() => navigate('CartScreen')} style={{ position: 'relative' }}>
          <ShoppingCart size={24} color="var(--text)" />
          {totalCartItems > 0 && (
            <span style={{
              position: 'absolute', top: -5, right: -5, 
              background: 'var(--primary)', color: 'white', 
              fontSize: '10px', fontWeight: 'bold',
              borderRadius: '50%', width: 18, height: 18,
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              {totalCartItems}
            </span>
          )}
        </button>
      </div>

      <div style={{ padding: '16px' }}>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
          <div style={{ 
            flex: 1, display: 'flex', alignItems: 'center', 
            background: 'white', borderRadius: '8px', padding: '8px 12px',
            border: '1px solid var(--border)'
          }}>
            <Search size={20} color="var(--text-muted)" style={{ marginRight: '8px' }} />
            <input 
              type="text" 
              placeholder="Search dishes..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ border: 'none', background: 'transparent', outline: 'none', flex: 1, fontSize: '1rem' }}
            />
          </div>
          <button 
            style={{ 
              background: isRecording ? '#ff4444' : 'var(--primary)', 
              border: 'none', borderRadius: '8px', 
              width: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white',
              transition: 'background 0.3s ease'
            }}
            onClick={handleVoiceClick}
            disabled={isProcessing}
          >
            {isProcessing ? <Loader2 size={20} /> : <Mic size={20} />}
          </button>
        </div>

        {recognizedText && (
          <div style={{ 
            padding: '12px', background: '#f0f9ff', border: '1px solid #bae6fd', 
            borderRadius: '8px', marginBottom: '16px', color: '#0369a1',
            fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px'
          }}>
            <Mic size={16} />
            <em>{recognizedText}</em>
          </div>
        )}

        {items.length === 0 ? (
          <div className="empty-state">
            <p>No items found matching "{searchQuery}"</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {items.map(item => {
              const qty = cart[item.id] || 0;
              return (
                <div key={item.id} className="card" style={{ display: 'flex', gap: '12px', padding: '12px' }}>
                  <img src={item.image} alt={item.name} style={{ width: 80, height: 80, borderRadius: '8px', objectFit: 'cover' }} />
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <h4 style={{ margin: 0, fontSize: '1rem' }}>{item.name}</h4>
                        {item.isSpecial && <span style={{ background: '#FFD700', color: '#8B6508', fontSize: '0.7rem', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold' }}>Premium</span>}
                      </div>
                      <p style={{ margin: '4px 0', fontSize: '0.85rem', color: 'var(--text-muted)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{item.description}</p>
                    </div>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                      <span style={{ fontWeight: 'bold', color: 'var(--primary)' }}>₹{item.price}</span>
                      
                      {qty === 0 ? (
                        <button 
                          style={{ 
                            background: 'white', border: '1px solid var(--primary)', color: 'var(--primary)',
                            padding: '4px 12px', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer'
                          }}
                          onClick={() => updateCart(item.id, 1)}
                        >
                          ADD
                        </button>
                      ) : (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '4px', padding: '2px' }}>
                          <button style={{ border: 'none', background: 'transparent', padding: '4px', display: 'flex' }} onClick={() => updateCart(item.id, -1)}>
                            <Minus size={16} color="var(--primary)" />
                          </button>
                          <span style={{ fontWeight: 'bold', minWidth: '12px', textAlign: 'center' }}>{qty}</span>
                          <button style={{ border: 'none', background: 'transparent', padding: '4px', display: 'flex' }} onClick={() => updateCart(item.id, 1)}>
                            <Plus size={16} color="var(--primary)" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {totalCartItems > 0 && (
        <div style={{ 
          padding: '20px 16px 30px', background: 'rgba(255,255,255,0.9)', 
          backdropFilter: 'blur(10px)', borderTop: '1px solid var(--border)', 
          position: 'sticky', bottom: 0, zIndex: 100 
        }}>
          <button className="btn" onClick={() => navigate('CartScreen')}>
            <ShoppingCart size={20} /> 
            View Cart ({totalCartItems})
            <span style={{ marginLeft: 'auto' }}>₹{Object.keys(cart).reduce((acc, id) => {
              const item = menuItems.find(m => m.id === id);
              return acc + (item ? item.price : 0) * cart[id];
            }, 0)}</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default MenuScreen;

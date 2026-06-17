import { useState } from 'react'
import './App.css'
import axios from 'axios';

function App() {
  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('');
  const [generateReply, setGenerateReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
const [copied, setCopied] = useState(false);

  const handleSubmit = async () => {
     setLoading(true);
     setError('');
     try{
      const response = await axios.post("http://localhost:8080/api/email/generate",
        {emailContent, tone});
      setGenerateReply(typeof response.data === 'string' ? response.data : JSON.stringify(response.data));
     }catch(error){
      setError('An error occurred while generating the reply. Please try again.');
      console.error(error);
     }
     finally{
      setLoading(false);
     }
  };
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-5">
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-2xl">
        
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Email Reply Generator
        </h1>

        {/* Email Content Box */}
        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-2">
            Original Email Content
          </label>

          <textarea
            className="w-full border border-gray-300 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
            rows="8"
            placeholder="Enter original email here..."
            value={emailContent || ''}
            onChange={(e) => setEmailContent(e.target.value)}
          />
        </div>

{/* Tone Dropdown */}
<div className="mb-4">
  <label className="block text-gray-700 font-semibold mb-2">
    Tone (Optional)
  </label>

  <select
    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
    value={tone || ''}
    onChange={(e) => setTone(e.target.value)}
  >
    <option value="">None</option>
    <option value="Professional">Professional</option>
    <option value="Casual">Casual</option>
    <option value="Formal">Formal</option>
  </select>
</div>


{/* Generate Reply Button */}
<button
  onClick={handleSubmit}
  disabled={!emailContent || loading}
  className={`w-full py-3 rounded-lg text-white font-semibold transition duration-300 ${
    !emailContent || loading
      ? 'bg-gray-400 cursor-not-allowed'
      : 'bg-blue-600 hover:bg-blue-700'
  }`}
>
  {loading ? (
    <div className="flex items-center justify-center gap-2">
      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
      Generating...
    </div>
  ) : (
    'Generate Reply'
  )}
</button>



{/* Generated Reply Section */}
{generateReply && (
  <div className="mt-6">
    <div className="flex items-center justify-between mb-2">
      <label className="block text-gray-700 font-semibold">
        Generated Reply
      </label>

      {/* Copy Button */}
      {/* <button
        onClick={() => navigator.clipboard.writeText(generateReply)}
        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
      >
        Copy
      </button> */}
      <button
  onClick={() => {
    navigator.clipboard.writeText(generateReply);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  }}
  className={`px-4 py-2 rounded-lg text-sm font-medium text-white transition ${
    copied
      ? 'bg-gray-600'
      : 'bg-green-600 hover:bg-green-700'
  }`}
>
  {copied ? 'Copied!' : 'Copy'}
</button>
    </div>

    <textarea
      className="w-full border border-gray-300 rounded-lg p-4 bg-gray-100 focus:outline-none"
      rows="8"
      value={generateReply || ''}
      readOnly
    />
  </div>
)}


      </div>
    </div>
  )
}

export default App


import React, { useState, useEffect, createContext, useContext } from 'react';
// Removed Firebase imports as connection is not needed for now
// import { initializeApp } from 'firebase/app';
// import { getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged } from 'firebase/auth';
// import { getFirestore, collection, addDoc } from 'firebase/firestore';

// FirebaseContext is no longer strictly necessary if no Firebase, but kept for structure if re-added later
const FirebaseContext = createContext(null);

// Main App Component
function App() {
  const [currentScreen, setCurrentScreen] = useState('submission');
  const [submittedClaim, setSubmittedClaim] = useState(null);
  const [claimCurrentStatus, setClaimCurrentStatus] = useState('Claim Received');

  // Removed Firebase initialization and authentication logic
  // const [firebaseApp, setFirebaseApp] = useState(null);
  // const [auth, setAuth] = useState(null);
  // const [db, setDb] = useState(null);
  // const [userId, setUserId] = useState(null);
  // const [isAuthReady, setIsAuthReady] = useState(false);

  // Removed useEffect for Firebase initialization

  const handleClaimSubmit = (claimData) => {
    // Assign a simple local ID as Firestore won't provide one
    const newClaimWithId = { ...claimData, id: Date.now().toString() };
    setSubmittedClaim(newClaimWithId);
    setCurrentScreen('status');
    // Simulate status change over time (e.g., for demo purposes)
    setTimeout(() => setClaimCurrentStatus('Claim Being Processed'), 3000);
    setTimeout(() => setClaimCurrentStatus('Claim Approved'), 8000);
    setTimeout(() => setClaimCurrentStatus('Claim Paid'), 12000);
  };

  // FirebaseContext value is now null as Firebase is not connected
  const firebaseContextValue = { firebaseApp: null, auth: null, db: null, userId: null, isAuthReady: true }; // isAuthReady set to true for demo

  return (
    <FirebaseContext.Provider value={firebaseContextValue}>
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 font-sans">
        <div className="bg-white p-6 md:p-8 rounded-lg shadow-xl w-full max-w-md">
          {/* Removed User ID display */}
          {currentScreen === 'submission' ? (
            <ClaimSubmission onSubmit={handleClaimSubmit} />
          ) : (
            <ClaimStatusTracker claim={submittedClaim} currentStatus={claimCurrentStatus} />
          )}
        </div>
      </div>
    </FirebaseContext.Provider>
  );
}

// Claim Submission Screen Component
function ClaimSubmission({ onSubmit }) {
  // Removed useContext for db and userId
  // const { db, userId } = useContext(FirebaseContext);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [incidentDescription, setIncidentDescription] = useState('');
  const [photos, setPhotos] = useState([]);
  const [policeReport, setPoliceReport] = useState(null);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setShowSuccessMessage(false);

    if (!fullName || !email || !phoneNumber || !incidentDescription) {
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);

    const claimData = {
      // userId: userId, // No userId needed without Firebase auth
      fullName,
      email,
      phoneNumber,
      incidentDescription,
      photos: photos.map(file => ({ name: file.name, type: file.type })),
      policeReport: policeReport ? { name: policeReport.name, type: policeReport.type } : null,
      status: 'New',
      submissionDate: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      aiRecommendation: null,
      adminDecision: null,
    };

    // Simulate async submission without Firestore
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay

    onSubmit(claimData); // Pass data to parent App component

    setShowSuccessMessage(true);
    setIsSubmitting(false);
  };

  const handlePhotoChange = (e) => {
    setPhotos(Array.from(e.target.files));
  };

  const handlePoliceReportChange = (e) => {
    setPoliceReport(e.target.files[0]);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">Submit a Claim</h2>

      <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Your Details</h3>
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
          <input
            type="text"
            id="fullName"
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1 mt-3">Email Address</label>
          <input
            type="email"
            id="email"
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700 mb-1 mt-3">Phone Number</label>
          <input
            type="tel"
            id="phoneNumber"
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="+234 801 234 5678"
            required
          />
        </div>
      </div>

      <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Incident Details</h3>
        <div>
          <label htmlFor="incidentDescription" className="block text-sm font-medium text-gray-700 mb-1">Incident Description</label>
          <textarea
            id="incidentDescription"
            rows="4"
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            placeholder="Briefly describe what happened (e.g., ‘Rear-ended on 3rd mainland bridge at 2:15 PM…’)"
            value={incidentDescription}
            onChange={(e) => setIncidentDescription(e.target.value)}
            required
          ></textarea>
        </div>
      </div>

      <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Upload Documents</h3>
        <div>
          <label htmlFor="photos" className="block text-sm font-medium text-gray-700 mb-1">Upload Photos</label>
          <input
            type="file"
            id="photos"
            accept="image/*"
            multiple
            className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            onChange={handlePhotoChange}
          />
          <p className="text-xs text-gray-500 mt-1">Tip: Upload clear photos showing the damage from different angles.</p>
          {photos.length > 0 && (
            <ul className="text-sm text-gray-600 mt-2 list-disc pl-5">
              {photos.map((file, index) => (
                <li key={index}>{file.name}</li>
              ))}
            </ul>
          )}
        </div>
        <div className="mt-4">
          <label htmlFor="policeReport" className="block text-sm font-medium text-gray-700 mb-1">Upload Police Report</label>
          <input
            type="file"
            id="policeReport"
            accept=".pdf,image/*"
            className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            onChange={handlePoliceReportChange}
          />
          {policeReport && (
            <p className="text-sm text-gray-600 mt-2">File: {policeReport.name}</p>
          )}
        </div>
      </div>

      {errorMessage && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md relative" role="alert">
          <span className="block sm:inline">{errorMessage}</span>
        </div>
      )}

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-md transition duration-300 ease-in-out transform hover:scale-105 shadow-lg flex items-center justify-center"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <svg className="animate-spin h-5 w-5 text-white mr-3" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        ) : null}
        {isSubmitting ? 'Submitting...' : 'Submit Claim'}
      </button>

      {showSuccessMessage && (
        <div className="mt-4 p-4 bg-green-100 text-green-800 rounded-md text-center">
          <p className="font-semibold text-lg">Claim Received!</p>
          <p className="text-sm">Your claim has been received. We’ll begin processing shortly.</p>
        </div>
      )}
    </form>
  );
}

// Claim Status Tracker Screen Component
function ClaimStatusTracker({ claim, currentStatus }) {
  const [enableNotifications, setEnableNotifications] = useState(false);

  const claimStages = [
    'New',
    'Claim Received',
    'Claim Being Processed',
    'Claim Approved',
    'Claim Paid',
  ];

  const effectiveCurrentStatus = currentStatus === 'New' ? 'Claim Received' : currentStatus;
  const currentStatusIndex = claimStages.indexOf(effectiveCurrentStatus);

  const actionMessage = () => {
    switch (effectiveCurrentStatus) {
      case 'Claim Approved':
        return "Our team will contact you shortly to confirm your payment information. Please check your email for payout confirmation.";
      case 'Claim Rejected':
        return `Your claim was rejected. Reason: Insufficient documentation.`;
      case 'Claim Paid':
        return "Thank you. Your claim has been resolved and payment completed.";
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">Your Claim Status</h2>

      <div className="text-center">
        <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold
          ${effectiveCurrentStatus === 'New' || effectiveCurrentStatus === 'Claim Received' ? 'bg-blue-100 text-blue-800' : ''}
          ${effectiveCurrentStatus === 'Claim Being Processed' ? 'bg-yellow-100 text-yellow-800' : ''}
          ${effectiveCurrentStatus === 'Claim Approved' ? 'bg-green-100 text-green-800' : ''}
          ${effectiveCurrentStatus === 'Claim Paid' ? 'bg-purple-100 text-purple-800' : ''}
          ${effectiveCurrentStatus === 'Claim Rejected' ? 'bg-red-100 text-red-800' : ''}
        `}>
          {effectiveCurrentStatus}
        </span>
      </div>

      {claim && (
        <div className="bg-gray-50 p-4 rounded-md border border-gray-200 text-sm text-gray-700">
          <h3 className="font-semibold mb-2">Claim Summary</h3>
          <p><strong>Incident:</strong> {claim.incidentDescription}</p>
          <p><strong>Submitted On:</strong> {new Date(claim.submissionDate).toLocaleDateString()}</p>
          <p><strong>Claim ID:</strong> {claim.id}</p>
        </div>
      )}

      <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Claim Progress</h3>
        <div className="flex flex-col space-y-4">
          {claimStages.map((stage, index) => (
            <div key={stage} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3
                ${index < currentStatusIndex ? 'bg-green-500' :
                   index === currentStatusIndex ? 'bg-yellow-500' :
                   'bg-gray-300'}
              `}>
                {index < currentStatusIndex ? (
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                ) : index === currentStatusIndex ? (
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                ) : (
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                )}
              </div>
              <span className={`font-medium ${index <= currentStatusIndex ? 'text-gray-800' : 'text-gray-500'}`}>
                {stage}
                {stage === 'Claim Rejected' && effectiveCurrentStatus === 'Claim Rejected' && <span className="ml-2 text-red-500">❌</span>}
              </span>
            </div>
          ))}
          {effectiveCurrentStatus === 'Claim Rejected' && !claimStages.includes('Claim Rejected') && (
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full flex items-center justify-center mr-3 bg-red-500">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </div>
              <span className="font-medium text-red-800">Claim Rejected ❌</span>
            </div>
          )}
        </div>
      </div>

      {actionMessage() && (
        <div className={`p-4 rounded-md ${effectiveCurrentStatus === 'Claim Rejected' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'}`}>
          <p>{actionMessage()}</p>
        </div>
      )}

      <div className="bg-gray-50 p-4 rounded-md border border-gray-200 space-y-4">
        <h3 className="text-lg font-semibold text-gray-700">Settings & Support</h3>
        <div className="flex items-center justify-between">
          <label htmlFor="notificationToggle" className="text-sm font-medium text-gray-700">Enable SMS/Email Alerts</label>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              id="notificationToggle"
              className="sr-only peer"
              checked={enableNotifications}
              onChange={() => setEnableNotifications(!enableNotifications)}
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:border-gray-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        </div>
        <button
          className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-md transition duration-300 ease-in-out flex items-center justify-center"
          onClick={() => alert('Simulating contact with Claims Officer. (This would open a chat/email client)')}
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>
          Contact Claims Officer
        </button>
      </div>

      <button
        onClick={() => window.location.reload()}
        className="w-full mt-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-2 px-4 rounded-md transition duration-300 ease-in-out"
      >
        Submit Another Claim
      </button>
    </div>
  );
}

export default App;

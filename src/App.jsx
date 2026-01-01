import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import Quiz from './components/Quiz';
import Processing from './components/Processing';
import SalesPage from './components/SalesPage';

function App() {
  const [step, setStep] = useState('landing');
  const [gymPreferenceScore, setGymPreferenceScore] = useState(0);

  const startQuiz = () => {
    setStep('quiz');
  };

  const finishQuiz = (score) => {
    setGymPreferenceScore(score);
    setStep('processing');
  };

  const finishProcessing = () => {
    setStep('sales');
  };

  return (
    <div className="w-full min-h-screen bg-white">
      {step === 'landing' && <LandingPage onStart={startQuiz} />}
      {step === 'quiz' && <Quiz onFinish={finishQuiz} />}
      {step === 'processing' && <Processing onComplete={finishProcessing} />}
      {step === 'sales' && <SalesPage score={gymPreferenceScore} />}
    </div>
  );
}

export default App;

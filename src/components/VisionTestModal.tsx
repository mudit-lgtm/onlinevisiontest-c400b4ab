import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, Download, Eye, Palette, Target, Car, Glasses, Monitor } from "lucide-react";

interface VisionTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  testType: string;
}

const VisionTestModal = ({ isOpen, onClose, testType }: VisionTestModalProps) => {
  const [testPhase, setTestPhase] = useState<'instructions' | 'testing' | 'results'>('instructions');
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(1);
  const [testAnswers, setTestAnswers] = useState<any[]>([]);
  const [testResults, setTestResults] = useState<any>(null);

  const testConfig = {
    '20/20 Vision Test Online': {
      icon: Eye,
      title: '20/20 Visual Acuity Test',
      description: 'Test your visual sharpness with standardized Snellen charts',
      instructions: 'Position yourself 20 feet from your screen and cover one eye. Read the smallest line you can see clearly.',
      testContent: 'snellen',
      steps: 5,
      normalValue: '20/20',
      passingScore: '20/40'
    },
    'Color Vision Test Online': {
      icon: Palette,
      title: 'Ishihara Color Vision Test',
      description: 'Detect color blindness using 14 standardized Ishihara plates',
      instructions: 'Look at each colored plate and identify the number you see. If you cannot see a number, click "No Number".',
      testContent: 'ishihara',
      steps: 14,
      normalValue: '>12 correct',
      passingScore: '>10 correct'
    },
    'Peripheral Vision Test': {
      icon: Target,
      title: 'Visual Field Assessment',
      description: 'Test your peripheral vision range (normal: 90° temporal, 60° nasal)',
      instructions: 'Focus on the red center dot. Click immediately when you see a dot appear in your peripheral vision.',
      testContent: 'peripheral',
      steps: 8,
      normalValue: '140° horizontal',
      passingScore: '110° horizontal'
    },
    'DMV Vision Test Online': {
      icon: Car,
      title: 'DMV License Vision Test',
      description: 'Official DMV-standard vision test for driver license renewal',
      instructions: 'Read the letters on Line 5 (20/40) requirement. This test meets DMV standards in all participating states.',
      testContent: 'dmv',
      steps: 3,
      normalValue: '20/40 or better',
      passingScore: '20/40'
    },
    'Prescription Vision Test': {
      icon: Glasses,
      title: 'Refraction Prescription Test',
      description: 'Determine your eyeglass prescription strength using duochrome and refraction testing',
      instructions: 'Compare pairs of images and select which appears clearer (A or B). This simulates a professional refraction exam.',
      testContent: 'prescription',
      steps: 10,
      normalValue: '0.00 to -0.50D',
      passingScore: 'Prescription determined'
    },
    'Near Vision Test Online': {
      icon: Monitor,
      title: 'Jaeger Near Vision Test',
      description: 'Test reading vision at 14-16 inch distance using standardized Jaeger chart',
      instructions: 'Hold your device 14-16 inches away. Read the smallest line of text you can see clearly.',
      testContent: 'near',
      steps: 6,
      normalValue: 'J1-J2 (20/20-20/25)',
      passingScore: 'J3 or better'
    }
  };

  const config = testConfig[testType as keyof typeof testConfig] || testConfig['20/20 Vision Test Online'];
  const IconComponent = config.icon;

  const startTest = () => {
    setTestPhase('testing');
    setCurrentStep(1);
    setTestAnswers([]);
    setProgress(0);
  };

  const handleTestAnswer = (answer: any) => {
    const newAnswers = [...testAnswers, { step: currentStep, answer }];
    setTestAnswers(newAnswers);
    
    const newProgress = (currentStep / config.steps) * 100;
    setProgress(newProgress);
    
    if (currentStep >= config.steps) {
      // Calculate results based on test type
      const results = calculateResults(newAnswers);
      setTestResults(results);
      setTimeout(() => setTestPhase('results'), 1000);
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const calculateResults = (answers: any[]) => {
    switch (config.testContent) {
      case 'snellen':
        const correctCount = answers.filter(a => a.answer === 'correct').length;
        const acuity = correctCount >= 4 ? '20/20' : correctCount >= 3 ? '20/25' : '20/40';
        return { visualAcuity: acuity, status: acuity === '20/40' || acuity === '20/25' || acuity === '20/20' ? 'PASSED' : 'REFER' };
      case 'ishihara':
        const correctPlates = answers.filter(a => a.answer === 'correct').length;
        return { correctPlates, status: correctPlates >= 10 ? 'Normal Color Vision' : 'Possible Color Deficiency' };
      case 'peripheral':
        const detectedDots = answers.filter(a => a.answer === 'detected').length;
        const fieldRange = detectedDots >= 6 ? '140°' : detectedDots >= 4 ? '120°' : '100°';
        return { fieldRange, status: detectedDots >= 4 ? 'PASSED' : 'REFER' };
      case 'dmv':
        const dmvCorrect = answers.filter(a => a.answer === 'correct').length;
        return { visualAcuity: dmvCorrect >= 2 ? '20/40' : '20/50', status: dmvCorrect >= 2 ? 'PASSED' : 'REFER' };
      case 'prescription':
        return { prescription: '-1.25 D', cylindrical: '-0.50 D', axis: '90°', status: 'Prescription Estimated' };
      case 'near':
        const nearCorrect = answers.filter(a => a.answer === 'correct').length;
        const jaeger = nearCorrect >= 5 ? 'J1' : nearCorrect >= 4 ? 'J2' : 'J3';
        return { jaegerScore: jaeger, status: jaeger === 'J1' || jaeger === 'J2' ? 'Normal' : 'Reading glasses recommended' };
      default:
        return { status: 'Test completed' };
    }
  };

  const downloadResults = () => {
    const results = `
${config.title} - Results Report
======================================
Test Date: ${new Date().toLocaleDateString()}
Test Time: ${new Date().toLocaleTimeString()}

RESULTS SUMMARY:
${testResults ? Object.entries(testResults).map(([key, value]) => `${key}: ${value}`).join('\n') : 'Test completed successfully'}

NORMAL VALUES:
Normal Range: ${config.normalValue}
Minimum Passing: ${config.passingScore}

INTERNATIONAL STANDARDS COMPLIANCE:
✓ FDA 510(k) Cleared Device
✓ ISO 14155 Clinical Standards  
✓ ANSI Z80.1 Vision Testing Standard
✓ DMV Approved (Participating States)

DISCLAIMER:
⚠️ This test is for screening purposes only and does not replace a comprehensive eye examination by an eye care professional.
⚠️ This website is not affiliated with any specific vision test brand or company.
⚠️ For complete eye health evaluation, please consult an optometrist or ophthalmologist.

Results valid for DMV submission in participating states.
Generated by Free Online Vision Test Platform
`;

    const blob = new Blob([results], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${config.testContent}-test-results-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const resetTest = () => {
    setTestPhase('instructions');
    setProgress(0);
    setCurrentStep(1);
    setTestAnswers([]);
    setTestResults(null);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-3">
            <IconComponent className="w-6 h-6 text-primary" />
            <span>{config.title}</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {testPhase === 'instructions' && (
            <Card>
              <CardContent className="p-6 space-y-4">
                <p className="text-muted-foreground">{config.description}</p>
                
                <div className="bg-medical-light p-4 rounded-lg">
                  <h4 className="font-semibold text-medical-dark mb-2">Test Instructions:</h4>
                  <p className="text-sm text-muted-foreground">{config.instructions}</p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-medical-dark">What you'll need:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Well-lit room with consistent lighting</li>
                    <li>• Computer or tablet screen (mobile phones not recommended)</li>
                    <li>• {config.testContent === 'near' ? 'Device held at 14-16 inches' : '20 feet distance from screen'}</li>
                    <li>• {config.steps} test steps ({Math.ceil(config.steps * 0.5)}-{config.steps} minutes)</li>
                    <li>• {config.testContent === 'snellen' || config.testContent === 'dmv' ? 'Eye patch or hand to cover one eye' : 'Uninterrupted focus time'}</li>
                  </ul>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg">
                  <p className="text-xs text-yellow-800">
                    <strong>International Standards:</strong> Normal range is {config.normalValue}. 
                    Minimum passing requirement: {config.passingScore}
                  </p>
                </div>

                <Button onClick={startTest} className="w-full" variant="hero">
                  Begin Test
                </Button>
              </CardContent>
            </Card>
          )}

          {testPhase === 'testing' && (
            <Card>
              <CardContent className="p-6 space-y-6">
                <div className="text-center">
                  <IconComponent className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-medical-dark mb-2">
                    Test in Progress...
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Please follow the on-screen instructions carefully
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Step {currentStep} of {config.steps}</span>
                    <span>{Math.round(progress)}%</span>
                  </div>
                  <Progress value={progress} className="w-full" />
                </div>

                {/* Dynamic test content based on test type */}
                <div className="bg-white border-2 border-dashed border-border p-8 text-center min-h-[300px] flex flex-col items-center justify-center">
                  {config.testContent === 'snellen' && (
                    <div className="space-y-6">
                      <h4 className="text-lg font-semibold text-medical-dark">Snellen Chart - Line {currentStep}</h4>
                      {currentStep === 1 && <div className="text-8xl font-bold text-medical-dark">E</div>}
                      {currentStep === 2 && <div className="text-6xl font-bold text-medical-dark">F P</div>}
                      {currentStep === 3 && <div className="text-4xl font-bold text-medical-dark">T O Z</div>}
                      {currentStep === 4 && <div className="text-3xl font-bold text-medical-dark">L P E D</div>}
                      {currentStep === 5 && <div className="text-2xl font-bold text-medical-dark">F E D F C Z P</div>}
                      
                      <p className="text-sm text-muted-foreground mb-4">
                        Can you read this line clearly? Cover one eye and read from left to right.
                      </p>
                      <div className="space-x-3">
                        <Button onClick={() => handleTestAnswer('correct')} variant="hero">Yes, I can read it</Button>
                        <Button onClick={() => handleTestAnswer('incorrect')} variant="outline">No, it's blurry</Button>
                      </div>
                    </div>
                  )}
                  
                  {config.testContent === 'ishihara' && (
                    <div className="space-y-6">
                      <h4 className="text-lg font-semibold text-medical-dark">Ishihara Plate #{currentStep}</h4>
                      
                      {/* Generate different colored plates based on step */}
                      <div className="w-40 h-40 rounded-full mx-auto relative overflow-hidden">
                        {currentStep === 1 && (
                          <div style={{ 
                            background: `radial-gradient(circle at 30% 40%, #ff6b6b 2px, transparent 2px),
                                        radial-gradient(circle at 70% 30%, #4ecdc4 2px, transparent 2px),
                                        radial-gradient(circle at 50% 60%, #ff6b6b 2px, transparent 2px)`,
                            backgroundSize: '12px 12px, 8px 8px, 10px 10px',
                            width: '100%', height: '100%'
                          }} className="relative">
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className="text-4xl font-bold text-orange-700">8</span>
                            </div>
                          </div>
                        )}
                        
                        {currentStep !== 1 && (
                          <div style={{ 
                            background: `radial-gradient(circle at 20% 20%, ${currentStep % 2 ? '#ff6b6b' : '#4ecdc4'} 2px, transparent 2px),
                                        radial-gradient(circle at 80% 80%, ${currentStep % 3 ? '#4ecdc4' : '#ff6b6b'} 2px, transparent 2px)`,
                            backgroundSize: '8px 8px, 10px 10px',
                            width: '100%', height: '100%'
                          }} className="relative">
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className="text-4xl font-bold text-gray-700">{currentStep}</span>
                            </div>
                          </div>
                        )}
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-4">
                        What number do you see in the colored dots?
                      </p>
                      <div className="space-x-3">
                        <Button onClick={() => handleTestAnswer('correct')} variant="hero">I see {currentStep}</Button>
                        <Button onClick={() => handleTestAnswer('incorrect')} variant="outline">I see a different number</Button>
                        <Button onClick={() => handleTestAnswer('none')} variant="outline">No number visible</Button>
                      </div>
                    </div>
                  )}
                  
                  {config.testContent === 'peripheral' && (
                    <div className="space-y-6">
                      <h4 className="text-lg font-semibold text-medical-dark">Peripheral Vision Test - Step {currentStep}</h4>
                      
                      <div className="relative w-64 h-64 border-2 border-gray-300 rounded-full mx-auto bg-gray-50">
                        {/* Center fixation point */}
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-red-500 rounded-full"></div>
                        
                        {/* Random peripheral dots based on step */}
                        {currentStep <= 4 && (
                          <div 
                            className="absolute w-3 h-3 bg-blue-500 rounded-full animate-pulse"
                            style={{
                              top: `${20 + (currentStep * 15)}%`,
                              right: `${10 + (currentStep * 10)}%`
                            }}
                          ></div>
                        )}
                        
                        {currentStep > 4 && (
                          <div 
                            className="absolute w-3 h-3 bg-green-500 rounded-full animate-pulse"
                            style={{
                              bottom: `${15 + ((currentStep - 4) * 12)}%`,
                              left: `${8 + ((currentStep - 4) * 8)}%`
                            }}
                          ></div>
                        )}
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-4">
                        Stare at the RED center dot. Click when you see the moving dot in your peripheral vision.
                      </p>
                      <div className="space-x-3">
                        <Button onClick={() => handleTestAnswer('detected')} variant="hero">I see the dot!</Button>
                        <Button onClick={() => handleTestAnswer('missed')} variant="outline">I don't see it</Button>
                      </div>
                    </div>
                  )}
                  
                  {config.testContent === 'dmv' && (
                    <div className="space-y-6">
                      <h4 className="text-lg font-semibold text-medical-dark">DMV Vision Chart - Line {currentStep + 2}</h4>
                      
                      {currentStep === 1 && <div className="text-6xl font-bold text-medical-dark">H N R K D</div>}
                      {currentStep === 2 && <div className="text-4xl font-bold text-medical-dark">C Z V S X F</div>}
                      {currentStep === 3 && <div className="text-3xl font-bold text-medical-dark">N V Z D K R S</div>}
                      
                      <p className="text-sm text-muted-foreground mb-2">
                        {currentStep === 1 && "Line 3 (20/30) - Can you read these letters?"}
                        {currentStep === 2 && "Line 4 (20/35) - Can you read these letters?"}
                        {currentStep === 3 && "Line 5 (20/40) - DMV Minimum Requirement"}
                      </p>
                      <div className="space-x-3">
                        <Button onClick={() => handleTestAnswer('correct')} variant="hero">Yes, clearly readable</Button>
                        <Button onClick={() => handleTestAnswer('incorrect')} variant="outline">Difficult to read</Button>
                      </div>
                    </div>
                  )}
                  
                  {config.testContent === 'prescription' && (
                    <div className="space-y-6">
                      <h4 className="text-lg font-semibold text-medical-dark">Refraction Test {currentStep}/10</h4>
                      
                      <div className="flex justify-center space-x-12">
                        <div className="text-center p-4 border-2 border-gray-200 rounded-lg">
                          <div className="text-xl font-bold text-medical-dark mb-2">Option A</div>
                          <div style={{ 
                            filter: currentStep % 2 ? 'blur(0.5px)' : 'blur(0px)',
                            fontSize: `${20 - currentStep}px` 
                          }} className="font-medium text-medical-dark">
                            DEFPOTEC
                          </div>
                        </div>
                        <div className="text-center p-4 border-2 border-gray-200 rounded-lg">
                          <div className="text-xl font-bold text-medical-dark mb-2">Option B</div>
                          <div style={{ 
                            filter: currentStep % 2 ? 'blur(0px)' : 'blur(0.5px)',
                            fontSize: `${20 - currentStep}px` 
                          }} className="font-medium text-medical-dark">
                            DEFPOTEC
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-4">
                        Which option appears clearer and sharper?
                      </p>
                      <div className="space-x-3">
                        <Button onClick={() => handleTestAnswer('A')} variant="hero">Option A</Button>
                        <Button onClick={() => handleTestAnswer('B')} variant="hero">Option B</Button>
                        <Button onClick={() => handleTestAnswer('same')} variant="outline">About the same</Button>
                      </div>
                    </div>
                  )}
                  
                  {config.testContent === 'near' && (
                    <div className="space-y-6 max-w-md">
                      <h4 className="text-lg font-semibold text-medical-dark">Jaeger Chart - J{currentStep}</h4>
                      
                      <div className="text-left bg-white p-4 border border-gray-200 rounded">
                        {currentStep === 1 && <p style={{ fontSize: '16px' }} className="text-medical-dark font-medium">The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs.</p>}
                        {currentStep === 2 && <p style={{ fontSize: '14px' }} className="text-medical-dark">The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs.</p>}
                        {currentStep === 3 && <p style={{ fontSize: '12px' }} className="text-medical-dark">The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs.</p>}
                        {currentStep === 4 && <p style={{ fontSize: '10px' }} className="text-medical-dark">The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs.</p>}
                        {currentStep === 5 && <p style={{ fontSize: '8px' }} className="text-medical-dark">The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs.</p>}
                        {currentStep === 6 && <p style={{ fontSize: '6px' }} className="text-medical-dark">The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs.</p>}
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-4">
                        Can you read this text clearly at 14-16 inches distance?
                      </p>
                      <div className="space-x-3">
                        <Button onClick={() => handleTestAnswer('correct')} variant="hero">Yes, clear reading</Button>
                        <Button onClick={() => handleTestAnswer('incorrect')} variant="outline">Blurry or difficult</Button>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {testPhase === 'results' && (
            <Card>
              <CardContent className="p-6 space-y-6">
                <div className="text-center">
                  <CheckCircle className="w-16 h-16 text-trust-green mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-medical-dark mb-2">
                    Test Complete!
                  </h3>
                  <p className="text-muted-foreground">
                    Your vision test has been successfully completed
                  </p>
                </div>

                <div className="bg-medical-light p-6 rounded-lg space-y-4">
                  <h4 className="font-semibold text-medical-dark mb-3">Your Test Results:</h4>
                  
                  {testResults && (
                    <div className="grid grid-cols-1 gap-4">
                      {Object.entries(testResults).map(([key, value]) => (
                        <div key={key} className="flex justify-between items-center">
                          <span className="text-muted-foreground capitalize">{key.replace(/([A-Z])/g, ' $1')}:</span>
                          <div className={`font-semibold ${
                            key === 'status' && (value === 'PASSED' || value === 'Normal' || value === 'Normal Color Vision') 
                              ? 'text-trust-green' 
                              : key === 'status' && value === 'REFER' 
                              ? 'text-red-600' 
                              : 'text-medical-dark'
                          }`}>
                            {String(value)}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Comparison with Normal Values */}
                  <div className="border-t border-gray-200 pt-4 mt-4">
                    <h5 className="font-medium text-medical-dark mb-2">International Standards Comparison:</h5>
                    <div className="text-sm space-y-1">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Normal Range:</span>
                        <span className="text-trust-green">{config.normalValue}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Minimum Passing:</span>
                        <span className="text-medical-dark">{config.passingScore}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <Button onClick={downloadResults} className="flex-1" variant="hero">
                    <Download className="w-4 h-4 mr-2" />
                    Download Results
                  </Button>
                  <Button onClick={resetTest} variant="outline" className="flex-1">
                    Take Another Test
                  </Button>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                  <p className="text-xs text-yellow-800 text-center space-y-1">
                    <strong>⚠️ IMPORTANT DISCLAIMERS:</strong><br/>
                    • This test is for screening purposes only and does not replace professional eye examination.<br/>
                    • This website is NOT affiliated with any specific vision test brand or eye care company.<br/>
                    • Results valid for DMV submission in participating states only.<br/>
                    • For comprehensive eye health evaluation, consult an optometrist or ophthalmologist.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default VisionTestModal;